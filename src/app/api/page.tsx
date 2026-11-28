import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { CONTACT, SITE } from "@/components/site";
import { checkedOn, pricedModels, snapshot } from "@/lib/data";

const FORM = "https://formspree.io/f/mqpqjvqe";
const FEED = `${SITE}/api/v1/prices.json`;

export const metadata: Metadata = {
  title: "Free AI API price data API | CostPerToken",
  description: "One JSON file with every provider's price for 1,600+ AI models, refreshed daily. Free, no key needed. Built for routers and tools that pick the cheapest provider.",
  alternates: { canonical: "/api" },
};

export default function ApiDocs() {
  const s = snapshot();
  const offers = s.offers.filter((o) => o.input != null && o.output != null).length;
  // A real entry trimmed to one offer, so the example can never drift from the feed.
  const o = s.offers.find((x) => x.model === "deepseek-v4-1-flash" && x.input != null && x.output != null)!;
  const sample = JSON.stringify({
    version: 1, checkedAt: s.checkedAt, units: "USD per 1M tokens",
    models: [{ key: o.model, name: "DeepSeek V4.1 Flash", url: `${SITE}/models/${o.model}`, offers: [{
      provider: o.provider, providerName: o.providerName, region: o.region, quantization: o.quantization, context: o.context,
      input: o.input, output: o.output, cacheRead: o.cacheRead, cacheWrite: o.cacheWrite, batchInput: o.batchInput, batchOutput: o.batchOutput, source: o.source,
    }] }, "…"],
  }, null, 2);
  return (
    <Prose title="Price data API" updated={checkedOn()}>
      <p>Every price on this site as one JSON file: {pricedModels().length.toLocaleString("en")} models, {offers.toLocaleString("en")} provider offers, refreshed every day at 06:00 UTC. It&rsquo;s free and needs no key. It&rsquo;s built for routers, agents and tools that pick the cheapest provider automatically.</p>

      <h2>Get the prices</h2>
      <pre className="prose__code"><code>{`curl ${FEED}`}</code></pre>
      <p>One request returns everything. Cache it and fetch it again once a day; the file only changes when prices are checked. The <code>checkedAt</code> field tells you when that was.</p>

      <h2>What&rsquo;s in it</h2>
      <pre className="prose__code"><code>{sample}</code></pre>
      <ul>
        <li><code>input</code>, <code>output</code>: price per 1M tokens in US dollars.</li>
        <li><code>cacheRead</code>, <code>cacheWrite</code>: the price for cached input tokens, or <code>null</code> when the provider has no cache pricing.</li>
        <li><code>batchInput</code>, <code>batchOutput</code>: the provider&rsquo;s batch prices, or <code>null</code> when it lists none.</li>
        <li><code>key</code>: the same model under one name, however each provider spells it. It matches the model page at <code>/models/&lt;key&gt;</code>.</li>
        <li><code>source</code>: where the price came from: <code>openrouter</code> (OpenRouter&rsquo;s model API) or <code>litellm</code> (LiteLLM&rsquo;s public price list).</li>
      </ul>

      <h2>Using it</h2>
      <ul>
        <li>Free for any use, including commercial tools. A link back to CostPerToken is appreciated.</li>
        <li>Prices are copied from public sources and can be wrong or out of date. Check the provider&rsquo;s own page before you rely on a price for billing.</li>
        <li>There&rsquo;s no uptime guarantee yet. Version 1&rsquo;s field names won&rsquo;t change; anything that breaks them becomes version 2 at a new address.</li>
      </ul>

      <h2>Tell us what you&rsquo;re building</h2>
      <p>Leave your email and we&rsquo;ll tell you before anything about the API changes. Tell us what else you need, like uptime, latency or price history per provider, and that&rsquo;s what we build next.</p>
      <form className="form" action={FORM} method="post" data-endpoint={FORM} data-sent="Thanks. We'll email you before the API changes." noValidate>
        <input type="hidden" name="_subject" value="New CostPerToken API user" />
        {/* Formspree drops any submission that fills this hidden field (bots do). */}
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cpt-trap" />
        <div className="field"><label htmlFor="api-email">Email</label>
          <input id="api-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="api-email-err" />
          <p className="field__error" id="api-email-err" hidden>Write an email address with an @, like name@example.com.</p></div>
        <div className="field"><label htmlFor="api-use">What are you building? (optional)</label>
          <input id="api-use" name="building" type="text" autoComplete="off" /></div>
        <div className="btn-row"><button className="btn btn--primary" type="submit">Get API updates</button></div>
        <p className="form__status" role="status" data-form-status="" />
        <p className="t-small">Used only for API news. See <a href="/privacy">Privacy</a>. Questions: <a href={`mailto:${CONTACT}?subject=CostPerToken%20API`}>{CONTACT}</a>.</p>
      </form>
    </Prose>
  );
}
