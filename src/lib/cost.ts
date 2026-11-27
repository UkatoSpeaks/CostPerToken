export type Workload = {
  requestsPerMonth: number;
  inputTokens: number; // per request, including cached tokens
  outputTokens: number; // per request, including reasoning tokens
  cacheHitRate: number; // 0..1 share of input tokens served from cache
  batch: boolean;
};

export type Price = {
  input: number; // USD per 1M tokens
  output: number;
  cacheRead: number | null;
  batchDiscount: number | null; // 0.5 = 50% off the whole bill
  batchInput?: number | null; // a provider's own batch rates, used instead of the discount when given
  batchOutput?: number | null;
};

/** Monthly USD cost of a workload on one offer. */
export function monthlyCost(w: Workload, p: Price): number {
  // No cache pricing means the provider bills every input token at the full rate.
  const hit = p.cacheRead == null ? 0 : w.cacheHitRate;
  const batchRates = w.batch && p.batchInput != null && p.batchOutput != null;
  const input = batchRates ? p.batchInput! : p.input;
  const output = batchRates ? p.batchOutput! : p.output;
  const perRequest =
    (w.inputTokens * (1 - hit) * input +
      w.inputTokens * hit * (p.cacheRead ?? 0) +
      w.outputTokens * output) /
    1e6;
  const discount = w.batch && !batchRates && p.batchDiscount ? p.batchDiscount : 0;
  return perRequest * w.requestsPerMonth * (1 - discount);
}

/** Offers sorted cheapest first for the given workload. */
export function rank<T extends Price>(w: Workload, offers: T[]) {
  return offers
    .map((o) => ({ ...o, monthly: monthlyCost(w, o) }))
    .sort((a, b) => a.monthly - b.monthly);
}
