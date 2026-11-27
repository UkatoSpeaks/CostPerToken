import { test } from "node:test";
import assert from "node:assert/strict";
import { monthlyCost, rank } from "./cost";

const w = { requestsPerMonth: 10_000, inputTokens: 1000, outputTokens: 500, cacheHitRate: 0.4, batch: false };

test("matches the cache example worked by hand", () => {
  // 10k req × (600×$2 + 400×$0.5 + 500×$8) / 1M = $54
  assert.equal(monthlyCost(w, { input: 2, output: 8, cacheRead: 0.5, batchDiscount: null }), 54);
});

test("no cache pricing bills all input at the full rate", () => {
  assert.equal(monthlyCost(w, { input: 2, output: 8, cacheRead: null, batchDiscount: null }), 60);
});

test("batch discount applies only when batch is on", () => {
  const p = { input: 2, output: 8, cacheRead: 0.5, batchDiscount: 0.5 };
  assert.equal(monthlyCost(w, p), 54);
  assert.equal(monthlyCost({ ...w, batch: true }, p), 27);
});

test("rank sorts cheapest first", () => {
  const r = rank(w, [
    { id: "a", input: 3, output: 15, cacheRead: null, batchDiscount: null },
    { id: "b", input: 0.5, output: 1, cacheRead: null, batchDiscount: null },
  ]);
  assert.deepEqual(r.map((o) => o.id), ["b", "a"]);
});

test("a provider's own batch rates replace the standard ones when batch is on", () => {
  const p = { input: 2, output: 8, cacheRead: 0.5, batchDiscount: null, batchInput: 1, batchOutput: 4 };
  // 10k req × (600×$1 + 400×$0.5 + 500×$4) / 1M = $28
  assert.equal(monthlyCost({ ...w, batch: true }, p), 28);
  assert.equal(monthlyCost(w, p), 54);
});
