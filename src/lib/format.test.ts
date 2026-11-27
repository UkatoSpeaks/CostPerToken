import { test } from "node:test";
import assert from "node:assert/strict";
import { perM, tokens } from "./format";

test("prices per 1M tokens keep their real digits", () => {
  assert.equal(perM(20), "$20.00");
  assert.equal(perM(0.3), "$0.30");
  assert.equal(perM(0.112), "$0.112");
  assert.equal(perM(0.0034), "$0.0034");
  assert.equal(perM(0.051), "$0.051");
  assert.equal(perM(0), "$0.00");
  assert.equal(perM(null), "—");
});

test("context windows read as K or M tokens", () => {
  assert.equal(tokens(1_000_000), "1M");
  assert.equal(tokens(1_048_576), "1.05M");
  assert.equal(tokens(131_072), "131K");
});
