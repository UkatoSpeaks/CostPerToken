import { test } from "node:test";
import assert from "node:assert/strict";
import { modelKey, providerKey } from "./normalize";

test("one key for a model across OpenRouter, Bedrock and Azure", () => {
  for (const raw of ["anthropic/claude-opus-5.5", "us.anthropic.claude-opus-5-5", "global.anthropic.claude-opus-5-5", "azure_ai/claude-opus-5-5", "claude-opus-5-5"])
    assert.equal(modelKey(raw), "claude-opus-5-5", raw);
});

test("drops provider paths, Bedrock versions and dated snapshots", () => {
  assert.equal(modelKey("deepinfra/meta-llama/Llama-4-Scout-17B-16E-Instruct"), "llama-4-scout-17b-16e-instruct");
  assert.equal(modelKey("meta.llama4-scout-17b-instruct-v1:0"), "llama-4-scout-17b-instruct");
  assert.equal(modelKey("azure/gpt-6-luna-2026-09-22"), "gpt-6-luna");
  assert.equal(modelKey("cloudflare/@cf/meta/llama-4-scout-17b-16e-instruct"), "llama-4-scout-17b-16e-instruct");
  assert.equal(modelKey("databricks/databricks-gemini-4-argon"), "gemini-4-argon");
});

test("keeps the vendor when a model is named by version only", () => {
  assert.equal(modelKey("bedrock/us-east-1/deepseek.v3.2"), "deepseek-v3-2");
  assert.equal(modelKey("azure_ai/deepseek-v3.2"), "deepseek-v3-2");
});

test("keeps short version suffixes that name a different build", () => {
  assert.notEqual(modelKey("deepseek/deepseek-v4.1-flash-1017"), modelKey("deepseek/deepseek-v4.1-flash"));
});

test("provider names from both sources meet", () => {
  assert.equal(providerKey("Amazon Bedrock"), providerKey("bedrock_converse"));
  assert.equal(providerKey("Together"), providerKey("together_ai"));
  assert.equal(providerKey("DeepInfra"), providerKey("deepinfra"));
  assert.equal(providerKey("Google AI Studio"), providerKey("gemini"));
});

test("folds LiteLLM's per-family provider names into one provider", () => {
  assert.equal(providerKey("vertex_ai-deepseek_models"), "google-vertex");
  assert.equal(providerKey("text-completion-openai"), "openai");
  assert.equal(providerKey("z_ai"), providerKey("zai"));
});
