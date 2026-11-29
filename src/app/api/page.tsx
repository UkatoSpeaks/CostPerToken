import type { Metadata } from "next";
import { Header, Footer, CONTACT, SITE } from "@/components/site";
import ApiKeyForm from "@/components/ApiKeyForm";
import { checkedOn, pricedModels, routesFor, snapshot } from "@/lib/data";
import { perM } from "@/lib/format";

export const metadata: Metadata = {
  title: "Free LLM price API: every provider's price as JSON | CostPerToken",
  description: "One JSON call returns every provider's price for 1,600+ AI models, refreshed daily. Free API key in seconds, or no key at all. Built for routers and agents that pick the cheapest provider.",
  alternates: { canonical: "/api" },
  openGraph: { title: "Free LLM price API | CostPerToken", description: "Every provider's price for 1,600+ AI models as one JSON call. Free.", url: "/api", images: ["/share.jpg"] },
};

const FIELDS = [
  ["input · output", "Price per 1M tokens, in US dollars."],
  ["cacheRead · cacheWrite", "The cached-input prices, or null when the provider has no cache pricing."],
  ["batchInput · batchOutput", "The provider's own batch prices, or null when it lists none."],
  ["key", "One name per model, however each provider spells it. Same as the model page at /models/<key>. Keys are kept stable; if one ever has to change, API key holders hear first."],
  ["quantization · context", "The number format the host runs (fp8, fp4…) and the context window in tokens."],
  ["providerModelId", "The model name the provider's own API expects, like deepseek-ai/DeepSeek-V3 at DeepInfra. Null when we don't know it."],
  ["openrouterId · openrouterProvider", "To call this exact host through OpenRouter: send openrouterId as the model and openrouterProvider in provider.order."],
  ["source", "Where the price came from: openrouter or litellm. Fetched daily at 06:00 UTC."],
];

export default function ApiPage() {
  const s = snapshot();
  const models = pricedModels().length;
  const offers = s.offers.filter((o) => o.input != null && o.output != null).length;
  // The hero window shows a real slice of today's feed: the cheapest three hosts of the model with the most hosts.
  const demo = pricedModels().map((m) => ({ m, r: routesFor(m.key) })).sort((a, b) => b.r.length - a.r.length)[0];
  const rows = demo.r.slice(0, 4);
  // A real entry trimmed to one offer, so the sample below can never drift from the feed.
  // Prefer a route that shows both ways to call it.
  const o = demo.r.find((r) => r.providerModelId && r.openrouterId) ?? rows[0];
  const sample = JSON.stringify({
    version: 1, checkedAt: s.checkedAt, units: "USD per 1M tokens",
    models: [{ key: demo.m.key, name: demo.m.name, url: `${SITE}/models/${demo.m.key}`, offers: [{
      provider: o.provider, providerName: o.providerName, region: o.region, quantization: o.quantization, context: o.context,
      input: o.input, output: o.output, cacheRead: o.cacheRead, cacheWrite: o.cacheWrite, batchInput: o.batchInput, batchOutput: o.batchOutput, source: o.source,
      openrouterId: o.openrouterId, openrouterProvider: o.openrouterProvider, providerModelId: o.providerModelId,
    }, "…"] }, "…"],
  }, null, 2);

  return (
    <>
      <Header current="/api" />
      <main id="top">
        <section className="hero hero--collage api-hero" data-enter="" aria-labelledby="api-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero__notice">Free · refreshed daily at 06:00 UTC</p>
              <h1 id="api-h">Every LLM API price, in one JSON call</h1>
              <p className="hero__lead">{models.toLocaleString("en")} models and {offers.toLocaleString("en")} provider prices, matched across naming schemes. Built for routers and agents that pick the cheapest provider on their own.</p>
              <div className="btn-row">
                <a className="btn btn--primary" href="#key">Get a free API key</a>
                <a className="btn btn--secondary" href="/api/v1/prices.json">Open the JSON</a>
              </div>
              <p className="hero__proof">Prices checked {checkedOn()}. No key needed for the open file.</p>
            </div>
            <div className="hero__art span-6 start-7" aria-hidden="true">
              <div className="ly-piece ly-piece--main d-win">
                <div className="d-win__bar"><span className="d-win__dots"><i /><i /><i /></span><span>GET /api/v1/prices · 200 OK</span></div>
                <div className="d-win__body">
                  <div className="d-main">
                    <div className="d-main__head"><span className="d-title">{demo.m.name}</span><span className="cpt-sorted">{demo.r.length} offers</span></div>
                    <pre className="api-json"><code>{rows.map((r) => `{ "providerName": "${r.providerName}",\n  "input": ${r.input}, "output": ${r.output},\n  "cacheRead": ${r.cacheRead} }`).join(",\n")}</code></pre>
                  </div>
                </div>
              </div>
              <div className="ly-piece ly-piece--note d-card">
                <div className="d-card__row"><span className="d-title-sm">One request</span><span className="d-chip">Daily</span></div>
                <div className="d-note__line"><i>1</i><span><b>{models.toLocaleString("en")}</b> models</span></div>
                <div className="d-note__line"><i>2</i><span><b>{offers.toLocaleString("en")}</b> prices, input from {perM(rows[0].input)}</span></div>
                <div className="d-note__line"><i>3</i><span><b>{s.providers.length}</b> providers, one name per model</span></div>
              </div>
            </div>
          </div></div>
        </section>

        <section className="section" id="key" aria-labelledby="key-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h2 id="key-h">Get a free API key</h2>
                <p>Your key arrives on this page in a second. Send it as <code>?key=</code> or an <code>Authorization: Bearer</code> header.</p>
                <ul className="api-list">
                  <li>Free for any use, including commercial tools. A link back is appreciated.</li>
                  <li>Fetch once a day; the prices change once a day.</li>
                  <li>Prices are copied from public sources and can be wrong. Check the provider before you bill on one.</li>
                </ul>
              </div>
              <div className="span-6 start-7 api-card">
                <ApiKeyForm site={SITE} />
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="fields" aria-labelledby="fields-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h2 id="fields-h">What each price holds</h2>
                <dl className="api-fields">
                  {FIELDS.map(([k, d]) => <div key={k}><dt><code>{k}</code></dt><dd>{d}</dd></div>)}
                </dl>
              </div>
              <div className="span-6 start-7 api-sample">
                <div className="api-sample__bar">GET /api/v1/prices.json</div>
                <pre className="api-sample__pre"><code>{sample}</code></pre>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer close={
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h">Need uptime, latency or price history?</h2>
            <p className="t-small muted">Tell us what your router needs next: <a href={`mailto:${CONTACT}?subject=CostPerToken%20API`}>{CONTACT}</a></p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href="#key">Get a free API key</a>
        </div>
      } />
    </>
  );
}
