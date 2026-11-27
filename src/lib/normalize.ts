/**
 * One key per model across sources, so OpenRouter's "anthropic/claude-opus-5.5", Bedrock's
 * "us.anthropic.claude-opus-5-5" and Azure's "azure_ai/claude-opus-5-5" all become "claude-opus-5-5".
 * shortcut: name rules only, so differently named builds of one model (e.g. Llama 4 Maverick
 * on Bedrock vs DeepInfra) stay apart; upgrade to a hand-kept alias table when model pages ship.
 */
const REGION = /^(us|eu|apac|ap|au|jp|ca|global|us-gov)\./;
const VENDOR = /^(anthropic|meta|amazon|mistral|cohere|ai21|deepseek|qwen|openai|google|writer|moonshot|minimax|zai|nvidia|xai)\./;

export function modelKey(raw: string): string {
  let k = raw.toLowerCase().trim();
  k = k.slice(k.lastIndexOf("/") + 1); // drop provider paths: azure_ai/, deepinfra/meta-llama/, bedrock/us-east-1/
  k = k.replace(/^@cf\//, "");
  while (REGION.test(k)) k = k.replace(REGION, "");
  const vendor = k.match(VENDOR)?.[1];
  if (vendor) {
    k = k.replace(VENDOR, "");
    if (/^v\d/.test(k)) k = `${vendor}-${k}`; // "deepseek.v3.2" names the model by version only
  }
  k = k.replace(/^databricks-/, "");
  k = k.replace(/-v\d+(:\d+)?$/, "").replace(/:\d+$/, ""); // Bedrock's "-v1:0"
  k = k.replace(/[-@]20\d{2}-?\d{2}-?\d{2}$/, ""); // dated snapshots
  k = k.replace(/^llama(\d)/, "llama-$1");
  return k.replace(/[._\s]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
}

/** Provider ids shared by both sources, so DeepInfra via OpenRouter and LiteLLM's "deepinfra" are one provider. */
const PROVIDER_ALIAS: Record<string, string> = {
  "amazon-bedrock": "amazon-bedrock", bedrock: "amazon-bedrock", "bedrock-converse": "amazon-bedrock", "bedrock-mantle": "amazon-bedrock",
  azure: "azure", "azure-ai": "azure",
  google: "google-vertex", "vertex-ai": "google-vertex", "vertex-ai-language-models": "google-vertex", "vertex-ai-anthropic-models": "google-vertex",
  gemini: "google-ai-studio", "google-ai-studio": "google-ai-studio",
  together: "together", "together-ai": "together",
  fireworks: "fireworks", "fireworks-ai": "fireworks",
  "mistral-ai": "mistral", codestral: "mistral", "x-ai": "xai", "z-ai": "zai", "moonshot-ai": "moonshot",
  "cohere-chat": "cohere", "azure-text": "azure", friendliai: "friendli", "xiaomi-mimo": "xiaomi",
  "fireworks-ai-embedding-models": "fireworks",
};

export function providerKey(raw: string): string {
  const k = raw.toLowerCase().trim().replace(/[._\s]+/g, "-").replace(/[^a-z0-9-]/g, "")
    .replace(/^text-completion-/, ""); // LiteLLM's legacy-endpoint names for the same provider
  if (k.startsWith("vertex-ai")) return "google-vertex";
  return PROVIDER_ALIAS[k] ?? PROVIDER_ALIAS[k.replace(/-\d+$/, "")] ?? k;
}

/** Not pay-per-token APIs: subscriptions priced by equivalence, and models that run on your own machine. */
export const NOT_AN_API = new Set(["github-copilot", "microsoft-365-copilot", "opencode-go", "ollama", "lemonade"]);
