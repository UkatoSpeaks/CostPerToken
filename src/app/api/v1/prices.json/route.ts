import { SITE } from "@/components/site";
import { pricedModels, snapshot } from "@/lib/data";

// Written once per build into out/api/v1/prices.json; the daily price refresh rebuilds it.
export const dynamic = "force-static";

/** The public price feed: every token-priced offer, grouped by model. Field names are the API contract; don't rename them. */
export function GET() {
  const s = snapshot();
  const byModel = new Map<string, typeof s.offers>();
  for (const o of s.offers) {
    if (o.input == null || o.output == null) continue;
    (byModel.get(o.model) ?? byModel.set(o.model, []).get(o.model)!).push(o);
  }
  return Response.json({
    version: 1,
    checkedAt: s.checkedAt,
    docs: `${SITE}/api`,
    units: "USD per 1M tokens",
    models: pricedModels().map((m) => ({
      key: m.key,
      name: m.name,
      url: `${SITE}/models/${m.key}`,
      offers: byModel.get(m.key)!.map((o) => ({
        provider: o.provider, providerName: o.providerName, region: o.region, quantization: o.quantization, context: o.context,
        input: o.input, output: o.output, cacheRead: o.cacheRead, cacheWrite: o.cacheWrite, batchInput: o.batchInput, batchOutput: o.batchOutput,
        source: o.source, openrouterId: o.openrouterId, openrouterProvider: o.openrouterProvider, providerModelId: o.providerModelId,
      })),
    })),
  });
}
