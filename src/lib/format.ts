/** Per-1M price, never rounded away: $20.00, $0.30, $0.112, $0.0042. */
export function perM(n: number | null): string {
  if (n == null) return "—";
  if (n >= 1 || n === 0) return `$${n.toFixed(2)}`;
  const s = String(+n.toPrecision(3)); // three significant digits keep $0.112 and $0.0034 exact
  const decimals = s.split(".")[1]?.length ?? 0;
  return `$${(+s).toFixed(Math.max(2, decimals))}`;
}

export const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** "1M", "128K" tokens. */
export const tokens = (n: number | null) => (n == null ? "—" : n >= 1e6 ? `${+(n / 1e6).toFixed(2)}M` : `${Math.round(n / 1000)}K`);

export const sourceName = (url: string) => (url.includes("openrouter") ? "OpenRouter" : "LiteLLM");
