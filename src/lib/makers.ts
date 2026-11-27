/** Who made a model, read from its key, and the logo file for that maker in /assets/icons. */
export type Maker = { name: string; icon: string };

// Order matters: the first rule whose pattern matches the key wins ("codellama" before "llama" is fine, both are Meta).
const RULES: [RegExp, Maker][] = [
  [/^claude/, { name: "Anthropic", icon: "claude" }],
  [/^(gpt|o\d|chatgpt|davinci|babbage|text-embedding|dall-e|whisper|tts|omni-moderation|sora|codex)/, { name: "OpenAI", icon: "openai" }],
  [/^(gemini|veo|imagen|lyria)/, { name: "Google", icon: "gemini" }],
  [/^(gemma|palm|text-bison|chat-bison)/, { name: "Google", icon: "google-icon" }],
  [/^(nemotron|nvidia|llama-nemotron)/, { name: "NVIDIA", icon: "nvidia" }],
  [/^(llama|codellama|l3-|meta|llama-guard)/, { name: "Meta", icon: "meta" }],
  [/^(qwen|qwq|qvq)/, { name: "Qwen", icon: "qwen-icon" }],
  [/^deepseek/, { name: "DeepSeek", icon: "deepseek" }],
  [/^(glm|chatglm|cogview|cogvideo)/, { name: "Z.ai", icon: "z-ai" }],
  [/^grok/, { name: "xAI", icon: "grok" }],
  [/^(mistral|ministral|mixtral|codestral|devstral|magistral|pixtral|voxtral|open-mistral|open-mixtral)/, { name: "Mistral", icon: "mistral" }],
  [/^granite/, { name: "IBM", icon: "ibm" }],
  [/^(kimi|moonshot)/, { name: "Moonshot AI", icon: "moonshot-ai-icon" }],
  [/^(command|cohere|c4ai|aya|embed-(english|multilingual)|rerank-(english|multilingual|v\d))/, { name: "Cohere", icon: "cohere" }],
  [/^(minimax|abab)/, { name: "MiniMax", icon: "minimax-icon" }],
  [/^(sonar|pplx|perplexity|r1-1776)/, { name: "Perplexity", icon: "perplexity" }],
  [/^phi/, { name: "Microsoft", icon: "microsoft-icon" }],
  [/^(nova|titan|amazon)/, { name: "Amazon", icon: "aws" }],
  [/^(stable|sd3|sdxl|stability)/, { name: "Stability AI", icon: "stability-ai-icon" }],
  [/^jina/, { name: "Jina AI", icon: "jina" }],
  [/^mercury/, { name: "Inception", icon: "inceptionlabs-icon" }],
  [/^(doubao|seed|seedream|seedance|skylark)/, { name: "ByteDance", icon: "bytedance" }],
  [/^ernie/, { name: "Baidu", icon: "baidu" }],
  [/^(fw-|fireworks)/, { name: "Fireworks", icon: "fireworks-ai" }],
  [/^together/, { name: "Together AI", icon: "togetherai" }],
  [/^mimo/, { name: "Xiaomi", icon: "xiaomi" }],
];

/** The maker of a model, or null when its name does not say (the page then shows a neutral glyph, never a made-up logo). */
export function makerOf(key: string): Maker | null {
  for (const [re, maker] of RULES) if (re.test(key)) return maker;
  return null;
}

/** The icon file for a model: its maker's logo, else the neutral chip glyph. */
export const iconFor = (key: string) => `/assets/icons/${makerOf(key)?.icon ?? "ui-cpu"}.svg`;
