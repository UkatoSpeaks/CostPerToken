import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Header, Footer, MAIN } from "@/components/site";
import ModelFinder from "@/components/ModelFinder";
import { checkedOn, pricedModels, routesFor, spreads } from "@/lib/data";
import { perM, usd } from "@/lib/format";
import { iconFor } from "@/lib/makers";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/* type: software
   deal: hero collage, nav nav-centre (dealt nav-cards: no photographs, re-dealt), close close-type, footer footer-dark,
         rhythm space, buttons solid, mark arc, radius sharp, ground sky, pairing funnel, palette cool-grey-cobalt
   moments: liquid-type in #sources (its own statement section)
   The hero, the hook line and the gaps row read today's data (src/lib/data.ts) at build time; the #compare and
   #sources previews further down are a fixed snapshot of 27 Nov 2026. Workload: the "Support bot" sample. */

const v = (o: Record<string, string | number>) => o as CSSProperties;
const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
);
// Formspree collects the alert sign-ups (Formspree account: CostPerToken alerts).
const FORM = "https://formspree.io/f/mqpqjvqe";


// The cheapest route of each model for the workload, sorted by that bill.
const models = [
  ["openai", "GPT-6 Luna", "OpenAI", "6 routes", "$46.50"],
  ["deepseek", "DeepSeek V4.1 Flash", "DeepInfra", "39 routes", "$74.93"],
  ["anthropic", "Claude Haiku 5.5", "Google", "5 routes", "$93.00"],
  ["mistral", "Mistral Large 4", "Mistral", "2 routes", "$483.00"],
  ["gemini", "Gemini 4 Carbon", "Google AI Studio", "5 routes", "$915.00"],
  ["anthropic", "Claude Sonnet 5.5", "Google", "5 routes", "$1,830.00"],
  ["openai", "GPT-6.2 Sol", "Google", "6 routes", "$1,830.00"],
  ["anthropic", "Claude Opus 5.5", "Amazon Bedrock", "6 routes", "$3,660.00"],
];

// Claude Opus 5.5, all six routes: input, output, cache read, cache write per 1M tokens.
const opus = [
  ["aws", "Amazon Bedrock", "$4.00", "$20.00", "$0.20", "$5.00", "$3,660.00"],
  ["azure", "Azure", "$4.00", "$20.00", "$0.20", "$5.00", "$3,660.00"],
  ["google-cloud", "Google", "$4.00", "$20.00", "$0.20", "$5.00", "$3,660.00"],
  ["aws", "Claude Platform on AWS", "$4.00", "$20.00", "$0.20", "$5.00", "$3,660.00"],
  ["anthropic", "Anthropic", "$4.00", "$20.00", "$0.20", "$5.00", "$3,660.00"],
  ["anthropic", "Anthropic, second listing", "$8.00", "$40.00", "$0.40", "$10.00", "$7,320.00"],
];

// Per 1M tokens, from the same fetch.
const sources = [
  ["anthropic", "Claude Opus 5.5", "Anthropic", "$4.00", "$20.00"],
  ["deepseek", "DeepSeek V4.1 Flash", "DeepInfra, fp8", "$0.112", "$0.336"],
  ["openai", "GPT-6 Luna", "OpenAI", "$0.10", "$0.50"],
];

const hub = {
  layout: "hub",
  size: "band",
  alt: "CostPerToken compares the prices of Anthropic, OpenAI, Google Cloud, AWS Bedrock, Azure, Cloudflare, DeepSeek and Together AI.",
  center: { label: "CostPerToken", icon: "ui:calculator" },
  spokes: [
    { label: "Anthropic", icon: "anthropic" }, { label: "OpenAI", icon: "openai" }, { label: "Google Cloud", icon: "google-cloud" },
    { label: "AWS Bedrock", icon: "aws" }, { label: "Azure", icon: "azure" }, { label: "Cloudflare", icon: "cloudflare" },
    { label: "DeepSeek", icon: "deepseek" }, { label: "Together AI", icon: "togetherai" },
  ],
};

// The monthly bill, cut down from src/lib/cost.ts to fit the panel: [line, highlighted html, note when the loop reaches it].
const code = [
  ["12", '<span class="k">function</span> <span class="f">monthly</span>(w, p) {', ""],
  ["13", '  <span class="k">const</span> hit = p.cacheRead', ""],
  ["14", '    ? w.cached : <span class="n">0</span>;', ""],
  ["15", '  <span class="k">const</span> perCall = (', ""],
  ["16", '    w.in * (<span class="n">1</span> - hit) * p.in +', ""],
  ["17", '    w.in * hit * p.cacheRead +', "Cached input pays the cache-read rate."],
  ["18", '    w.out * p.out) / <span class="n">1e6</span>;', "Reasoning tokens count as output."],
  ["19", '  <span class="k">return</span> perCall * w.calls;', ""],
  ["20", "}", ""],
];

const faq = [
  ["Is the price comparison free?", "Yes. Comparing and alerts cost nothing. If we ever add referral links, each one will be marked, and none will change the ranking."],
  ["Where do the prices come from?", "Today, from OpenRouter's public model API, checked 27 Nov 2026. Each provider's own pricing page comes next. Every row links its source."],
  ["What goes into the monthly bill?", "Requests times uncached input, cached input and output tokens, each at its own rate per million. Cache writes, long-context tiers and batch rates are not priced in yet."],
  ["What do fp8, fp4 and mxfp4 mean?", "The number format a host runs the model in. Lower precision is cheaper and can lower output quality, so every row shows it."],
  ["Why is the lowest input price not the cheapest?", "Output and cache rates differ too. On DeepSeek V4.1 Flash, Wafer charges least for input, yet DeepInfra bills $13.81 less a month."],
  ["Can I get the prices as JSON?", "Yes. Every price is one JSON file, refreshed daily and free, with a free API key if you want one. The API page in the menu shows how."],
];

export default function Home() {
  // Today's data, read at build time (the daily price refresh rebuilds the page)
  const gaps = spreads();
  const top = gaps[0];
  const live = routesFor(top.key).filter((r) => r.monthly > 0).slice(0, 5);
  const finder = pricedModels()
    .map((m) => ({ m, n: routesFor(m.key).length }))
    .sort((a, b) => b.n - a.n)
    .slice(0, 400)
    .map(({ m }) => [m.key, m.name] as [string, string]);
  return (
    <>
      <Header />

      <main id="top">
        <section className="hero hero--collage" data-enter="" aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <p className="hero__notice"><a className="hero__notice-link" href={`/models/${top.key}`}>Today: {top.name} varies {Math.floor(top.times)}× in price across providers →</a></p>
              <h1 id="hero-h">LLM API prices, ranked by your monthly bill</h1>
              <p className="hero__lead">The cheapest price per token is often not the cheapest bill. CostPerToken ranks every provider of a model by what your traffic would cost each month.</p>
              <ModelFinder models={finder} />
              <p className="hero__proof">Prices checked {checkedOn()}. <a className="link" href="/calculator">Or price your own traffic</a></p>
            </div>
            <a className="hero__art span-6 start-7" href={`/models/${top.key}`} aria-label={`${top.name} on ${top.routes} providers, ranked by monthly bill: ${top.low.providerName} cheapest at ${usd.format(top.low.monthly)}. Open every route.`}>
              <div className="ly-piece ly-piece--main d-win" aria-hidden="true">
                <div className="d-win__bar"><span className="d-win__dots"><i /><i /><i /></span><span>Live · Support bot sample workload</span></div>
                <div className="d-win__body">
                  <div className="d-side">
                    <span className="is-on"><i />Models</span><span><i />Alerts</span><span><i />Sources</span>
                    <span className="d-side__label">Workloads</span><span><i />Support bot</span><span><i />Nightly batch</span>
                  </div>
                  <div className="d-main">
                    <div className="d-main__head"><span className="d-title">{top.name}</span><span className="cpt-sorted">Sorted by monthly bill</span></div>
                    <div className="d-rows">
                      {live.map((r, i) => (
                        <div className="d-row" key={i}>
                          <div><b>{r.providerName}</b><small>{[r.quantization, `${perM(r.input)} in`, `${perM(r.output)} out`].filter(Boolean).join(" · ")}</small></div>
                          <span className="num">{usd.format(r.monthly)}</span>
                          <span className={i ? "d-chip d-chip--low" : "d-chip"}>{i ? `+${Math.round((r.monthly / live[0].monthly - 1) * 100)}%` : "Cheapest"}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="ly-piece ly-piece--note d-card" aria-hidden="true">
                <div className="d-card__row"><span className="d-title-sm">Support bot</span><span className="d-chip">Ranked</span></div>
                <div className="d-note__line"><i>1</i><span><b>300,000</b> requests a month</span></div>
                <div className="d-note__line"><i>2</i><span><b>2,000</b> in, <b>400</b> out, half cached</span></div>
                <div className="d-note__line"><i>3</i><span>{top.routes} routes from <b>{usd.format(top.low.monthly)}</b> to {usd.format(top.high.monthly)}</span></div>
              </div>
            </a>
          </div></div>
        </section>

        <section className="section gaps" id="gaps" aria-labelledby="gaps-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 id="gaps-h" className="span-5">Biggest price gaps today</h2>
              <p className="span-6 start-7">Same model, same workload, a different provider. Each card is today&rsquo;s cheapest and dearest monthly bill for the sample support bot. Open one to see every route.</p>
            </div>
            {/* one card per model family, so the row shows the breadth of models, not four DeepSeek builds */}
            <div className="gaps__grid">
              {gaps.filter((g, i) => gaps.findIndex((x) => x.key.split("-")[0] === g.key.split("-")[0]) === i).slice(0, 4).map((g) => (
                <a className="gap-card" href={`/models/${g.key}`} key={g.key}>
                  <span className="gap-card__head"><img className="ml__icon" src={iconFor(g.key)} alt="" width="20" height="20" loading="lazy" /><b>{g.name}</b></span>
                  <span className="gap-card__times">{g.times.toFixed(1)}×</span>
                  <span className="gap-card__range">{usd.format(g.low.monthly)} to {usd.format(g.high.monthly)} a month</span>
                  <span className="gap-card__meta">{g.routes} providers · cheapest: {g.low.providerName}</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="compare" aria-labelledby="compare-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 id="compare-h" className="span-5">Every route of a model, priced for one workload</h2>
              <div className="span-6 start-7 stack-4">
                <p>A preview with the Support bot sample: 300,000 requests a month, 2,000 tokens in, 400 out, half cached. Left, each model&rsquo;s cheapest route. Right, all six routes for Claude Opus 5.5.</p>
                <a className="link" href="/models/claude-opus-5-5">See every Claude Opus 5.5 route</a>
              </div>
            </div>
            <div className="ui app" role="img" aria-label="Eight models ranked by monthly bill beside Claude Opus 5.5 on six providers, five at $3,660 and one at $7,320" data-ui-pause-host="">
              <div className="app__pane app__pane--list">
                <div className="ui ui-panel ui-win" data-ui="window" data-open="Open" data-work="Pricing" data-done="Ranked">
                  <div className="ui-win__bar">
                    <span className="ui-win__crumb">Preview <i>/</i> <b>Support bot</b></span>
                  </div>
                  <div className="ui-win__body">
                    <nav className="ui-win__side" aria-hidden="true">
                      <span className="ui-win__nav is-on">Models<em>8</em></span>
                      <span className="ui-win__label">Workload</span>
                      <span className="ui-win__nav"><span className="ui-win__hash">#</span>Support bot</span>
                    </nav>
                    <div className="ui-win__main">
                      <div className="ui-win__cols" aria-hidden="true"><span>Model</span><span>Cheapest on</span><span>Routes</span><span>Month</span></div>
                      <ul className="ui-win__rows">
                        {models.map(([icon, name, on, routes, bill]) => (
                          <li className="ui-win__row" data-row="" key={name}>
                            <img className="ui-avatar" data-icon={icon} src={`/assets/icons/${icon}.svg`} alt="" width="28" height="28" loading="lazy" />
                            <span className="ui-win__who">{name}</span><span className="ui-win__sub">{on}</span>
                            <span className={name === "Claude Opus 5.5" ? "ui-win__st is-you" : "ui-win__st"} data-st="">{routes}</span><span className="ui-win__age">{bill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              <div className="app__pane app__pane--open">
                <div className="ui ui-panel cpt-open">
                  <div className="cpt-open__head"><b>Claude Opus 5.5</b><span>6 routes · 1M context · Support bot</span></div>
                  <div className="cpt-table">
                    <div className="cpt-row cpt-row--head"><span>Provider</span><span>Input</span><span>Output</span><span>Cache read</span><span>Cache write</span><span>Month</span></div>
                    {opus.map(([icon, name, ...cells], i) => (
                      <div className="cpt-row" key={i}>
                        <span className="cpt-who"><img data-icon={icon} src={`/assets/icons/${icon}.svg`} alt="" width="20" height="20" loading="lazy" /><span><b>{name}</b><small>Source: OpenRouter API · 27 Nov</small></span></span>
                        {cells.map((c, j) => <span key={j} className={j === 4 ? "cpt-bill" : undefined}>{c}</span>)}
                      </div>
                    ))}
                  </div>
                  <p className="cpt-note">Prices per 1M tokens. Month counts input, output and cache reads; cache writes are not priced in yet. One Anthropic listing bills double, and OpenRouter does not say why.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="sources" aria-labelledby="sources-h">
          <div className="wrap">
            <div data-moment="liquid-type" className="section-head" style={v({ maxWidth: "none" })}>
              <h2 id="sources-h" className="mo-lt__type">Every price shows its source</h2>
              <p>Each row links where the price came from and the day we checked it. A price we cannot trace to a source is left off the list.</p>
              <p><a className="link" href="#compare">See every route for Claude Opus 5.5</a></p>
            </div>
            <div className="ui ui-panel cpt-open cpt-sources">
              {sources.map(([icon, model, host, inp, out]) => (
                <div className="cpt-row" key={model}>
                  <span className="cpt-who"><img data-icon={icon} src={`/assets/icons/${icon}.svg`} alt="" width="20" height="20" loading="lazy" /><span><b>{model}</b><small>{host}</small></span></span>
                  <span>{inp} in</span><span>{out} out</span><a className="cpt-src" href="https://openrouter.ai/api/v1/models">openrouter.ai/api/v1/models</a><span>Checked 27 Nov 2026</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="alerts" aria-labelledby="alerts-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-5">
                <h2 id="alerts-h">Emails you when a price drops</h2>
                <p className="t-lead">Name the model you run. When a provider changes that model&rsquo;s price, you get one email with the old and new price.</p>
                <form className="form" action={FORM} method="post" data-endpoint={FORM} data-sent="You're on the list. We'll email you when that model's price changes." noValidate>
                  <input type="hidden" name="_subject" value="New CostPerToken price alert" />
                  {/* Formspree drops any submission that fills this hidden field (bots do). */}
                  <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cpt-trap" />
                  <div className="field"><label htmlFor="f-email">Email</label>
                    <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                    <p className="field__error" id="f-email-err" hidden>Write an email address with an @, like name@example.com.</p></div>
                  <div className="field"><label htmlFor="f-model">Model to watch</label>
                    <input id="f-model" name="model" type="text" list="f-model-list" autoComplete="off" required aria-describedby="f-model-err" />
                    <datalist id="f-model-list">{models.map(([, name]) => <option key={name} value={name} />)}</datalist>
                    <p className="field__error" id="f-model-err" hidden>Write the model&rsquo;s name, like Claude Sonnet 5.5.</p></div>
                  <div className="btn-row"><button className="btn btn--primary" type="submit">{MAIN}</button></div>
                  <p className="form__status" role="status" data-form-status="" />
                  <p className="t-small">One email per change, each with an unsubscribe link. Your email is used for nothing else; see <a href="/privacy">Privacy</a>.</p>
                </form>
              </div>
              <div className="frame frame--split frame--lit span-6 start-7" id="alerts-frame">
                <div className="stage cpt-center">
                  <div className="at-rise fit" style={v({ "--fit-max": "380px", "--ax": "32px" })}>
                    <div className="ui ui-notify" data-ui="notify">
                      <ul className="ui-notify__list" data-notify-list="">
                        <li className="ui-note"><span className="ui-note__ico"><img data-icon="deepseek" src="/assets/icons/deepseek.svg" alt="" width="20" height="20" loading="lazy" /></span><span className="ui-note__text"><span className="ui-note__title">DeepSeek V4.1 Flash<time>27 Nov</time></span><span className="ui-note__body">Cheapest route: DeepInfra, $74.93 a month</span></span></li>
                        <li className="ui-note"><span className="ui-note__ico"><img data-icon="anthropic" src="/assets/icons/anthropic.svg" alt="" width="20" height="20" loading="lazy" /></span><span className="ui-note__text"><span className="ui-note__title">Claude Opus 5.5<time>27 Nov</time></span><span className="ui-note__body">Five clouds at $4 in, $20 out per 1M tokens</span></span></li>
                        <li className="ui-note"><span className="ui-note__ico"><img data-icon="openai" src="/assets/icons/openai.svg" alt="" width="20" height="20" loading="lazy" /></span><span className="ui-note__text"><span className="ui-note__title">GPT-6 Luna<time>27 Nov</time></span><span className="ui-note__body">Cheapest model for Support bot, $46.50 a month</span></span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="providers" aria-labelledby="providers-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 id="providers-h" className="span-5">Prices from labs, clouds and model hosts</h2>
              <p className="span-6 start-7">Anthropic and OpenAI beside the clouds that resell them, and the hosts that run open models. Relays paid only in crypto stay off the list.</p>
            </div>
            <div className="dg cpt-hub" data-diagram={JSON.stringify(hub)} />
            <p className="cpt-hub-names">{hub.spokes.map((s) => s.label).join(" · ")}</p>
          </div>
        </section>

        <section className="section" id="questions" aria-labelledby="questions-h">
          <div className="wrap">
            <div className="grid grid--top">
              <div className="span-5 stack-4">
                <h2 id="questions-h">Questions</h2>
                <p>About the prices, the maths and the alerts.</p>
                <div className="panel cpt-code">
                  <div className="stage"><div className="at-rise fit" style={v({ "--fit-max": "none", "--ax": "0px", "--ay": "0px", "--ay-sm": "0px", "--ax-sm": "0px" })} data-ui-loop="">
                    <div className="ui ui-panel ui-code" data-ui="code">
                      <div className="ui-code__tabs"><span className="ui-code__tab is-on"><i className="ui-code__lang">TS</i>cost.ts</span><span className="ui-spacer" /><span className="ui-chip ui-chip--plain ui-code__chip" data-code-chip="">3 rates</span></div>
                      <pre className="ui-code__pre"><code>
{code.map(([n, html, note]) => <span key={n} className={n === "14" ? "ui-code__ln is-mark" : "ui-code__ln"} data-n={n} data-note={note || undefined} dangerouslySetInnerHTML={{ __html: html + "\n" }} />)}
                      </code></pre>
                      <div className="ui-code__hint" data-code-hint=""><span className="ui-dot" /><span data-code-text="">No cache price: every input token pays the full rate.</span></div>
                    </div>
                  </div></div>
                </div>
              </div>
              <div className="faq span-6 start-7">
                {faq.map(([q, a]) => <div className="faq__item" key={q}><h3>{q}</h3><p>{a}</p></div>)}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer close={
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Know when your model gets cheaper</h2>
              <p className="t-small muted">Free. One email per price change.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#alerts">{MAIN}{arrow}</a>
          </div>
      } />
      <nav className="actionbar" aria-label="Quick actions"><a className="btn btn--primary" href="#alerts">{MAIN}</a></nav>
    </>
  );
}
