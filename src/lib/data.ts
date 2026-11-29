// Server-only: reads the price snapshot at build time. Pages never ship this file to the browser.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { monthlyCost, type Workload } from "./cost";

export type Offer = {
  model: string; provider: string; providerName: string; region: string | null; quantization: string | null;
  mode: string; context: number | null;
  input: number | null; output: number | null; cacheRead: number | null; cacheWrite: number | null;
  batchInput: number | null; batchOutput: number | null;
  perImage: number | null; perSecond: number | null; perRequest: number | null;
  source: "openrouter" | "litellm"; sourceUrl: string;
  openrouterId: string | null; openrouterProvider: string | null; providerModelId: string | null;
};
export type Model = { key: string; name: string; vendor: string; context: number | null; modalities: string[]; sourceIds: string[] };
type Snapshot = { checkedAt: string; models: Model[]; offers: Offer[]; providers: { id: string; name: string }[] };

/** The sample workload every model page is priced for (the same "Support bot" as the landing page). */
export const SAMPLE: Workload = { requestsPerMonth: 300_000, inputTokens: 2000, outputTokens: 400, cacheHitRate: 0.5, batch: false };

let cache: Snapshot | null = null;
export function snapshot(): Snapshot {
  cache ??= JSON.parse(readFileSync(join(process.cwd(), "data/prices.json"), "utf8")) as Snapshot;
  return cache;
}

/** A route as a model page shows it: identical regional listings of one provider merged into one row. */
export type Route = Offer & { regions: string[]; monthly: number };

export function routesFor(key: string): Route[] {
  const groups = new Map<string, Route>();
  for (const o of snapshot().offers) {
    if (o.model !== key || o.input == null || o.output == null) continue;
    const same = [o.provider, o.quantization, o.input, o.output, o.cacheRead, o.cacheWrite, o.batchInput, o.batchOutput].join("|");
    const g = groups.get(same);
    if (g) { if (o.region && !g.regions.includes(o.region)) g.regions.push(o.region); continue; }
    groups.set(same, {
      ...o, regions: o.region ? [o.region] : [],
      monthly: monthlyCost(SAMPLE, { input: o.input, output: o.output, cacheRead: o.cacheRead, batchDiscount: null }),
    });
  }
  return [...groups.values()].sort((a, b) => a.monthly - b.monthly);
}

/** Models with at least one token-priced route: the ones that get a page. */
export function pricedModels(): Model[] {
  const priced = new Set(snapshot().offers.filter((o) => o.input != null && o.output != null).map((o) => o.model));
  return snapshot().models.filter((m) => priced.has(m.key));
}

export function model(key: string): Model | undefined {
  return snapshot().models.find((m) => m.key === key);
}

export const checkedOn = () => new Date(snapshot().checkedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** A model's price gap for the sample workload: dearest route over cheapest. */
export type Spread = { key: string; name: string; routes: number; low: Route; high: Route; times: number };

/**
 * The widest same-model price gaps, among models with at least `minRoutes` priced routes.
 * Many routes keep one stale listing from dominating, so the homepage only quotes gaps that hold up.
 */
export function spreads(minRoutes = 20): Spread[] {
  return pricedModels()
    .map((m) => {
      const r = routesFor(m.key).filter((x) => x.monthly > 0);
      return r.length < minRoutes ? null : { key: m.key, name: m.name, routes: r.length, low: r[0], high: r.at(-1)!, times: r.at(-1)!.monthly / r[0].monthly };
    })
    .filter((s): s is Spread => s !== null)
    .sort((a, b) => b.times - a.times);
}
