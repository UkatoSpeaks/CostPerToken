import { test } from "node:test";
import assert from "node:assert/strict";
import { modelKey, providerKey, providerName, modelName, providerModelId } from "./normalize";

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

test("display names: known ids, OpenRouter's own names, then a tidy fallback", () => {
  assert.equal(providerName("clf-ai-gateway", "clf_ai_gateway"), "Cloudflare AI Gateway");
  assert.equal(providerName("inferencenet", "InferenceNet"), "InferenceNet");
  assert.equal(providerName("pareto-inference", "pareto_inference"), "Pareto Inference");
});

test("OpenRouter's batch and free variants get a suffix the snapshot can fold or label", () => {
  assert.equal(modelKey("anthropic/claude-opus-5.5:batch"), "claude-opus-5-5-batch");
  assert.equal(modelKey("meta-llama/llama-4-scout:free"), "llama-4-scout-free");
});

test("a vendor written before the family name is the same model", () => {
  assert.equal(modelKey("anthropic-claude-3-5-haiku"), "claude-3-5-haiku");
  assert.equal(modelKey("vertex_ai/meta-llama-4-scout"), "llama-4-scout");
});

test("readable names for LiteLLM-only models", () => {
  assert.equal(modelName("claude-3-5-haiku"), "Claude 3.5 Haiku");
  assert.equal(modelName("llama-4-scout-17b-16e-instruct"), "Llama 4 Scout 17B 16E Instruct");
  assert.equal(modelName("gpt-6-luna"), "GPT 6 Luna");
  assert.equal(modelName("deepseek-v3-2"), "DeepSeek V3.2");
});

test("Vertex's @default and dated tags are the same model", () => {
  assert.equal(modelKey("vertex_ai/claude-haiku-5-5@default"), "claude-haiku-5-5");
  assert.equal(modelKey("claude-opus-5-5@20260921"), "claude-opus-5-5");
});

test("providerModelId gives the name each provider's own API expects", () => {
  assert.equal(providerModelId("deepinfra/deepseek-ai/DeepSeek-V3", "deepinfra"), "deepseek-ai/DeepSeek-V3");
  assert.equal(providerModelId("gpt-4o", "openai"), "gpt-4o");
  assert.equal(providerModelId("us.anthropic.claude-opus-5-5", "bedrock_converse"), "us.anthropic.claude-opus-5-5");
  assert.equal(providerModelId("bedrock/us-east-1/anthropic.claude-v2", "bedrock"), "anthropic.claude-v2");
  assert.equal(providerModelId("bedrock/*/1-month-commitment/cohere.command-text-v14", "bedrock"), "cohere.command-text-v14");
  assert.equal(providerModelId("vertex_ai/claude-3-5-haiku", "vertex_ai-anthropic_models"), "claude-3-5-haiku");
  assert.equal(providerModelId("amazon-nova/nova-micro-v1", "amazon_nova"), "nova-micro-v1");
  assert.equal(providerModelId("azure/eu/gpt-4o-2024-08-06", "azure"), "gpt-4o-2024-08-06");
  assert.equal(providerModelId("azure/global-standard/gpt-4o-2024-08-06", "azure"), "gpt-4o-2024-08-06");
  assert.equal(providerModelId("low/1024-x-1024/gpt-image-1.5", "openai"), null);
});
