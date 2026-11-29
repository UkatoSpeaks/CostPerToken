/**
 * Pulls today's AI API prices from OpenRouter and LiteLLM into data/prices.json.
 * Run: pnpm snapshot. Every offer keeps its source URL; a missing price stays null, never 0.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { modelKey, modelName, providerKey, providerName, providerModelId, AZURE_REGION, NOT_AN_API } from "../src/lib/normalize";

const OR_MODELS = "https://openrouter.ai/api/v1/models";
const LITELLM = "https://raw.githubusercontent.com/BerriAI/litellm/main/model_prices_and_context_window.json";
const LITELLM_PAGE = "https://github.com/BerriAI/litellm/blob/main/model_prices_and_context_window.json";
const now = new Date().toISOString();
const today = now.slice(0, 10);

export type Offer = {
  model: string; provider: string; providerName: string; region: string | null; quantization: string | null;
  mode: string; context: number | null;
  // USD per 1M tokens
  input: number | null; output: number | null; cacheRead: number | null; cacheWrite: number | null;
  batchInput: number | null; batchOutput: number | null;
  // other units, USD
  perImage: number | null; perSecond: number | null; perRequest: number | null;
  source: "openrouter" | "litellm"; sourceUrl: string;
  // How a router calls this route: through OpenRouter (model id + provider routing tag), or the provider's own API.
  openrouterId: string | null; openrouterProvider: string | null; providerModelId: string | null;
};
type Model = { key: string; name: string; vendor: string; context: number | null; modalities: string[]; sourceIds: string[] };

/** Per-token string or number to USD per 1M tokens; null for missing or negative (OpenRouter's "-1" means variable). */
const perM = (x: unknown) => { const n = Number(x); return x == null || x === "" || !Number.isFinite(n) || n < 0 ? null : +(n * 1e6).toPrecision(6); };
const usd = (x: unknown) => { const n = Number(x); return x == null || !Number.isFinite(n) || n < 0 ? null : n; };

async function json(url: string, tries = 3): Promise<any> {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { headers: { "User-Agent": "costpertoken-snapshot" } });
    if (res.ok) return res.json();
    if (i >= tries) throw new Error(`${res.status} ${url}`);
    await new Promise((r) => setTimeout(r, 1000 * i));
  }
}

/** Runs fn over items, `limit` at a time. */
async function pool<T, R>(items: T[], limit: number, fn: (t: T) => Promise<R>): Promise<R[]> {
  const out: R[] = []; let i = 0;
  await Promise.all(Array.from({ length: limit }, async () => { while (i < items.length) { const j = i++; out[j] = await fn(items[j]); } }));
  return out;
}

const CHAT_MODES = new Set(["chat", "responses", "completion"]);
const models = new Map<string, Model>();
const offers: Offer[] = [];
const providers = new Map<string, string>();

function addModel(key: string, name: string, vendor: string, context: number | null, modalities: string[], id: string) {
  const m = models.get(key);
  if (!m) models.set(key, { key, name, vendor, context, modalities, sourceIds: [id] });
  else { m.sourceIds.push(id); m.context = Math.max(m.context ?? 0, context ?? 0) || null; }
}

// 1. OpenRouter: every model, then each model's routes (one request per model).
const orModels: any[] = (await json(OR_MODELS)).data;
let failed = 0;
await pool(orModels, 6, async (m) => {
  const key = modelKey(m.id);
  addModel(key, m.name.replace(/^[^:]+:\s*/, ""), m.id.split("/")[0], m.context_length ?? null, m.architecture?.output_modalities ?? [], m.id);
  const url = `https://openrouter.ai/api/v1/models/${m.id}/endpoints`;
  let eps: any[];
  try { eps = (await json(url)).data?.endpoints ?? []; } catch { failed++; return; }
  for (const e of eps) {
    const p = e.pricing ?? {};
    const provider = providerKey(e.provider_name);
    if (NOT_AN_API.has(provider)) continue;
    providers.set(provider, e.provider_name);
    offers.push({
      model: key, provider, providerName: e.provider_name, region: null, quantization: e.quantization && e.quantization !== "unknown" ? e.quantization : null,
      mode: "chat", context: e.context_length ?? null,
      input: perM(p.prompt), output: perM(p.completion), cacheRead: perM(p.input_cache_read), cacheWrite: perM(p.input_cache_write),
      batchInput: null, batchOutput: null, perImage: usd(p.image) || null, perSecond: null, perRequest: usd(p.request) || null,
      source: "openrouter", sourceUrl: url,
      openrouterId: m.id, openrouterProvider: e.tag ?? null, providerModelId: null,
    });
  }
});

// OpenRouter lists batch as its own model id ("…:batch"); move those prices onto the base model's routes.
let batchFolded = 0;
// A provider can list a model several times (a standard and a priority rate), so pair batch and standard
// listings in price order: the cheapest batch rate goes with the cheapest standard rate, and so on.
const byInput = (x: Offer, y: Offer) => (x.input ?? 0) - (y.input ?? 0);
const batchGroups = new Map<string, Offer[]>();
for (const o of offers) if (o.model.endsWith("-batch")) {
  const k = `${o.model.slice(0, -"-batch".length)}|${o.provider}`;
  batchGroups.set(k, [...(batchGroups.get(k) ?? []), o]);
}
for (const [k, batch] of batchGroups) {
  const [base, provider] = k.split("|");
  const standard = offers.filter((o) => o.model === base && o.provider === provider).sort(byInput);
  batch.sort(byInput).forEach((bo, i) => { const o = standard[i]; if (o && o.batchInput == null) { o.batchInput = bo.input; o.batchOutput = bo.output; batchFolded++; } });
}
for (let i = offers.length - 1; i >= 0; i--) if (offers[i].model.endsWith("-batch")) offers.splice(i, 1);
for (const k of [...models.keys()]) if (k.endsWith("-batch")) models.delete(k);

// 2. LiteLLM: the direct-provider list prices, including batch, image, audio and video rates.
const ll: Record<string, any> = await json(LITELLM);
const routed = new Set(offers.map((o) => `${o.model}|${o.provider}`));
let skippedDeprecated = 0, skippedRouted = 0;
for (const [id, e] of Object.entries(ll)) {
  if (id === "sample_spec" || !e?.litellm_provider) continue;
  if (e.deprecation_date && e.deprecation_date < today) { skippedDeprecated++; continue; }
  const offer: Offer = {
    model: modelKey(id), provider: providerKey(e.litellm_provider), providerName: e.litellm_provider,
    region: id.match(/^(us|eu|apac|ap|au|jp|ca|global)\./)?.[1] ?? id.match(/^bedrock\/([a-z]{2}-[a-z]+-\d)\//)?.[1]
      ?? (id.startsWith("azure/") && AZURE_REGION.test(id.split("/")[1]) && id.split("/").length > 2 ? id.split("/")[1] : null),
    quantization: null, mode: CHAT_MODES.has(e.mode ?? "chat") ? "chat" : e.mode, context: e.max_input_tokens ?? null,
    input: perM(e.input_cost_per_token), output: perM(e.output_cost_per_token),
    cacheRead: perM(e.cache_read_input_token_cost), cacheWrite: perM(e.cache_creation_input_token_cost),
    batchInput: perM(e.input_cost_per_token_batches), batchOutput: perM(e.output_cost_per_token_batches),
    perImage: usd(e.output_cost_per_image ?? e.input_cost_per_image), perSecond: usd(e.output_cost_per_second ?? e.input_cost_per_second),
    perRequest: usd(e.input_cost_per_request), source: "litellm", sourceUrl: LITELLM_PAGE,
    openrouterId: null, openrouterProvider: null, providerModelId: providerModelId(id, e.litellm_provider),
  };
  if (NOT_AN_API.has(offer.provider)) continue;
  if ([offer.input, offer.output, offer.perImage, offer.perSecond, offer.perRequest].every((x) => x == null)) continue; // unpriced
  if (routed.has(`${offer.model}|${offer.provider}`)) { // OpenRouter already has this route, with quantization
    skippedRouted++;
    // The same route on OpenRouter gains the provider's own model name, so a router can also call it directly.
    // Only at the same prices: one model key can cover several dated versions, each with its own name and price.
    for (const o of offers) if (o.model === offer.model && o.provider === offer.provider && o.providerModelId == null && o.input === offer.input && o.output === offer.output) o.providerModelId = offer.providerModelId;
    if (offer.batchInput != null) for (const o of offers) if (o.model === offer.model && o.provider === offer.provider && o.batchInput == null && o.input === offer.input) { o.batchInput = offer.batchInput; o.batchOutput = offer.batchOutput; }
    continue;
  }
  addModel(offer.model, modelName(offer.model), e.litellm_provider, offer.context, e.mode ? [e.mode] : [], id);
  providers.set(offer.provider, providers.get(offer.provider) ?? e.litellm_provider);
  offers.push(offer);
}

// One display name per provider, so DeepInfra reads the same whichever source listed it.
for (const [id, raw] of providers) providers.set(id, providerName(id, raw));
for (const o of offers) o.providerName = providers.get(o.provider)!;

// 3. Drop exact duplicate rows (one host listed twice at the same prices), then models with no offer left.
const seen = new Set<string>();
const unique = offers.filter((o) => { const k = JSON.stringify({ ...o, sourceUrl: "", openrouterId: "", openrouterProvider: "", providerModelId: "" }); return !seen.has(k) && !!seen.add(k); });
const dupes = offers.length - unique.length;
offers.splice(0, offers.length, ...unique);
const priced = new Set(offers.map((o) => o.model));
const out = {
  checkedAt: now,
  sources: [
    { id: "openrouter", name: "OpenRouter model API", url: OR_MODELS, checkedAt: now },
    { id: "litellm", name: "LiteLLM model price list", url: LITELLM_PAGE, checkedAt: now },
  ],
  providers: [...providers].filter(([id]) => offers.some((o) => o.provider === id)).map(([id, name]) => ({ id, name })).sort((a, b) => a.id.localeCompare(b.id)),
  models: [...models.values()].filter((m) => priced.has(m.key)).sort((a, b) => a.key.localeCompare(b.key)),
  offers,
};
// Refuse to publish a gutted price list when a source is down or half-answers (the daily job then fails loudly instead).
const orRoutes = offers.filter((o) => o.source === "openrouter").length;
const llOffers = offers.length - orRoutes;
if (out.models.length < 1500 || orRoutes < 800 || llOffers < 3000 || failed > orModels.length * 0.1)
  throw new Error(`snapshot looks incomplete: ${out.models.length} models, ${orRoutes} OpenRouter routes (${failed} models failed), ${llOffers} LiteLLM offers. Nothing written.`);
mkdirSync("data", { recursive: true });
writeFileSync("data/prices.json", JSON.stringify(out));

// The calculator's slice for the browser: chat offers with both token prices, as compact rows.
const chat = offers.filter((o) => o.mode === "chat" && o.input != null && o.output != null);
const calcModels = [...new Set(chat.map((o) => o.model))].sort();
const names = new Map(out.models.map((m) => [m.key, m.name]));
const urls = [...new Set(chat.map((o) => o.sourceUrl))];
mkdirSync("public/data", { recursive: true });
writeFileSync("public/data/calc.json", JSON.stringify({
  checkedAt: now,
  models: calcModels.map((k) => [k, names.get(k) ?? k]),
  // [model index, provider, detail (quantization or region), input, output, cache read, batch input, batch output, source index]
  offers: chat.map((o) => [calcModels.indexOf(o.model), o.providerName, o.quantization ?? o.region ?? "", o.input, o.output, o.cacheRead, o.batchInput, o.batchOutput, urls.indexOf(o.sourceUrl)]),
  sources: urls,
}));
console.log(`calculator: ${calcModels.length} models, ${chat.length} offers`);

const tokenModels = new Set(offers.filter((o) => o.input != null).map((o) => o.model));
console.log(`models ${out.models.length} (token-priced ${tokenModels.size}), providers ${out.providers.length}, offers ${offers.length}`);
console.log(`openrouter routes ${offers.filter((o) => o.source === "openrouter").length} (${failed} models failed), litellm offers ${offers.filter((o) => o.source === "litellm").length}`);
console.log(`skipped: ${skippedDeprecated} deprecated, ${skippedRouted} already routed via OpenRouter, ${dupes} exact duplicates`);
console.log(`batch rates attached from OpenRouter :batch models: ${batchFolded}; routes with a batch rate: ${offers.filter((o) => o.batchInput != null).length}`);
console.log(`routes with a provider model id: ${offers.filter((o) => o.providerModelId).length}, with an OpenRouter route: ${offers.filter((o) => o.openrouterId).length}`);
console.log(`free (both input and output $0): ${offers.filter((o) => o.input === 0 && o.output === 0).length}`);
console.log(`vs tokenpricing.co: 724 models, 273 providers`);
