import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { makerOf, iconFor } from "./makers";

test("models map to the lab that made them", () => {
  assert.equal(makerOf("claude-opus-5-5")?.name, "Anthropic");
  assert.equal(makerOf("gpt-6-luna")?.name, "OpenAI");
  assert.equal(makerOf("o4-mini")?.name, "OpenAI");
  assert.equal(makerOf("gemini-4-carbon")?.name, "Google");
  assert.equal(makerOf("llama-4-scout-17b-16e-instruct")?.name, "Meta");
  assert.equal(makerOf("deepseek-v4-1-flash")?.name, "DeepSeek");
  assert.equal(makerOf("qwen3-max")?.name, "Qwen");
  assert.equal(makerOf("glm-5-3")?.name, "Z.ai");
  assert.equal(makerOf("kimi-k3")?.name, "Moonshot AI");
  assert.equal(makerOf("mixtral-8x22b")?.name, "Mistral");
  assert.equal(makerOf("llama-nemotron-ultra-253b")?.name, "NVIDIA");
});

test("unknown makers get no logo rather than a guessed one", () => {
  assert.equal(makerOf("abliterated-model"), null);
  assert.equal(iconFor("abliterated-model"), "/assets/icons/ui-cpu.svg");
});

test("every logo a rule names is on disk", () => {
  for (const key of ["claude-x", "gpt-x", "gemini-x", "gemma-x", "llama-x", "qwen-x", "deepseek-x", "glm-x", "grok-x", "mistral-x", "granite-x", "kimi-x",
    "nemotron-x", "command-x", "minimax-x", "sonar-x", "phi-x", "nova-x", "stable-x", "jina-x", "mercury-x", "doubao-x", "ernie-x", "mimo-x", "fw-x", "together-x", "unknown-x"])
    assert.ok(existsSync(`public${iconFor(key)}`), key);
});
