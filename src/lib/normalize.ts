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
  k = k.replace(/@(default|latest|\d[\w.-]*)$/, ""); // Vertex's "claude-haiku-5-5@default", "…@20260921"
  while (REGION.test(k)) k = k.replace(REGION, "");
  const vendor = k.match(VENDOR)?.[1];
  if (vendor) {
    k = k.replace(VENDOR, "");
    if (/^v\d/.test(k)) k = `${vendor}-${k}`; // "deepseek.v3.2" names the model by version only
  }
  k = k.replace(/^databricks-/, "");
  k = k.replace(/^(anthropic|openai|google|meta|mistralai|mistral)-(?=claude|gpt|o\d|gemini|gemma|llama|mistral|mixtral|codestral)/, ""); // "anthropic-claude-…" is "claude-…"
  k = k.replace(/-v\d+(:\d+)?$/, "").replace(/:\d+$/, ""); // Bedrock's "-v1:0"
  k = k.replace(/[-@]20\d{2}-?\d{2}-?\d{2}$/, ""); // dated snapshots
  k = k.replace(/^llama(\d)/, "llama-$1");
  return k.replace(/[._:\s]+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, ""); // OpenRouter's ":batch" / ":free" become "-batch" / "-free"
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

/** Display names for provider ids that only LiteLLM lists (OpenRouter's own names win where both have one). */
const NAMES: Record<string, string> = {
  "amazon-bedrock": "Amazon Bedrock", "amazon-nova": "Amazon Nova", azure: "Azure", "google-vertex": "Google Vertex AI", "google-ai-studio": "Google AI Studio",
  openai: "OpenAI", anthropic: "Anthropic", mistral: "Mistral", xai: "xAI", deepseek: "DeepSeek", deepinfra: "DeepInfra", together: "Together AI",
  fireworks: "Fireworks", groq: "Groq", cerebras: "Cerebras", sambanova: "SambaNova", nebius: "Nebius", novita: "Novita", hyperbolic: "Hyperbolic",
  "lambda-ai": "Lambda", perplexity: "Perplexity", replicate: "Replicate", databricks: "Databricks", snowflake: "Snowflake", "nvidia-nim": "NVIDIA NIM",
  oci: "Oracle Cloud", watsonx: "IBM watsonx", dashscope: "Alibaba DashScope", "vercel-ai-gateway": "Vercel AI Gateway", "clf-ai-gateway": "Cloudflare AI Gateway",
  wandb: "Weights & Biases", sail: "SAIL", "fal-ai": "fal", cohere: "Cohere", ai21: "AI21", voyage: "Voyage AI", "jina-ai": "Jina AI", deepgram: "Deepgram",
  elevenlabs: "ElevenLabs", assemblyai: "AssemblyAI", runwayml: "Runway", stability: "Stability AI", recraft: "Recraft", "black-forest-labs": "Black Forest Labs",
  moonshot: "Moonshot AI", zai: "Z.ai", minimax: "MiniMax", volcengine: "Volcengine", siliconflow: "SiliconFlow", sagemaker: "Amazon SageMaker",
  baseten: "Baseten", friendli: "Friendli", featherless: "Featherless", "huawei-maas": "Huawei MaaS", scaleway: "Scaleway",
  ovhcloud: "OVHcloud", nscale: "Nscale", gmi: "GMI Cloud", "qwen-ai-platform": "Qwen AI Platform", qwencloud: "Qwen Cloud", upstage: "Upstage",
};

export function providerName(id: string, fallback?: string): string {
  if (NAMES[id]) return NAMES[id];
  if (fallback && /[A-Z]/.test(fallback)) return fallback; // already a proper name, e.g. OpenRouter's "InferenceNet"
  return id.split("-").map((w) => (w.length <= 3 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1))).join(" ");
}

const WORDS: Record<string, string> = {
  gpt: "GPT", glm: "GLM", qwen: "Qwen", llama: "Llama", claude: "Claude", gemini: "Gemini", gemma: "Gemma", deepseek: "DeepSeek", mistral: "Mistral",
  mixtral: "Mixtral", codestral: "Codestral", grok: "Grok", phi: "Phi", kimi: "Kimi", minimax: "MiniMax", nova: "Nova", command: "Command", jamba: "Jamba",
  sonar: "Sonar", ernie: "ERNIE", yi: "Yi", olmo: "OLMo", nemotron: "Nemotron", granite: "Granite", hermes: "Hermes", sdxl: "SDXL", tts: "TTS", vl: "VL",
  ai: "AI", api: "API", it: "IT", fp8: "FP8", fp4: "FP4", moe: "MoE", r1: "R1", o1: "o1", o3: "o3", o4: "o4",
};

/** A readable name from a model key, for models that only LiteLLM lists: "claude-3-5-haiku" -> "Claude 3.5 Haiku". */
export function modelName(key: string): string {
  return key
    .replace(/(^|-)(v?\d)-(\d)(?=-|$)/g, "$1$2.$3") // "3-5" is version 3.5, "v3-2" is V3.2
    .split("-")
    .map((w) => WORDS[w] ?? (/^\d+(\.\d+)?[bmke]$/.test(w) ? w.toUpperCase() : /^v\d/.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(" ");
}

/**
 * The model name to send to the provider's own API, from a LiteLLM key; null when the key is not one.
 * "deepinfra/deepseek-ai/DeepSeek-V3" → "deepseek-ai/DeepSeek-V3"; "bedrock/us-east-1/anthropic.claude-v2" → "anthropic.claude-v2".
 */
export const AZURE_REGION = /^(us|eu|us-gov|global|apac)$/;

export function providerModelId(key: string, litellmProvider: string): string | null {
  const [first, ...rest] = key.split("/");
  if (!rest.length) return key; // "gpt-4o", "us.anthropic.claude-…": already the API name
  const family = (s: string) => s.replace(/-/g, "_");
  if (!first || !family(litellmProvider).startsWith(family(first))) return null; // e.g. OpenAI image tiers "low/1024-x-1024/…"
  if (first === "bedrock") return rest.at(-1)!; // Bedrock puts region and commitment before the id
  // LiteLLM prices Azure per region and deployment type in the path; the model name is what follows
  if (first === "azure" && rest.length > 1 && (AZURE_REGION.test(rest[0]) || /^(global-)?standard$/.test(rest[0]))) rest.shift();
  return rest.join("/");
}
