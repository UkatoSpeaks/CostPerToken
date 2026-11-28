import { test } from "node:test";
import assert from "node:assert/strict";
import { issueKey, keyId } from "./apikey";

test("an issued key checks out and gives back its id", () => {
  const { id, key } = issueKey("s1");
  assert.match(key, /^cpt_[0-9a-f]{48}$/);
  assert.equal(keyId(key, "s1"), id);
});

test("a tampered key, another secret's key or junk is refused", () => {
  const { key } = issueKey("s1");
  const flipped = key.slice(0, -1) + (key.endsWith("0") ? "1" : "0");
  assert.equal(keyId(flipped, "s1"), null);
  assert.equal(keyId(key, "s2"), null);
  assert.equal(keyId("cpt_nope", "s1"), null);
  assert.equal(keyId(null, "s1"), null);
});
