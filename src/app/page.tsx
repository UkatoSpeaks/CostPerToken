import type { CSSProperties } from "react";

/* type: software
   deal: hero collage, nav nav-centre (dealt nav-cards: no photographs, re-dealt), close close-type, footer footer-dark,
         rhythm space, buttons solid, mark arc, radius sharp, ground sky, pairing funnel, palette cool-grey-cobalt
   moments: liquid-type in #sources (its own statement section)
   Every price below is from OpenRouter's public API, fetched 27 Nov 2026, run through src/lib/cost.ts for the
   "Support bot" workload: 300,000 requests a month, 2,000 tokens in, 400 out, 50% of input cached. */

const v = (o: Record<string, string | number>) => o as CSSProperties;
const arrow = (
  <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true"><path className="m-arrow__stem" d="M1 6h8" /><path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" /></svg>
);
const MAIN = "Get price alerts";
// Formspree collects the alert sign-ups (Formspree account: CostPerToken alerts).
const FORM = "https://formspree.io/f/mqpqjvqe";

// DeepSeek V4.1 Flash, the five cheapest of its 39 routes for the workload.
const flash = [
  ["DeepInfra", "fp8 · $0.112 in · $0.336 out", "$74.93", "Cheapest"],
  ["Wafer", "mxfp4 · lowest input, $0.051 · $0.567 out", "$88.74", "+18%"],
  ["DeepInfra", "Second endpoint · fp8 · $0.140 in · $0.420 out", "$93.66", "+25%"],
  ["River", "$0.120 in · $0.480 out", "$94.32", "+26%"],
  ["Relace", "fp4 · $0.120 in · $0.500 out", "$96.90", "+29%"],
];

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
  ["Can I get the prices as JSON?", "A JSON API is coming. People who sign up for price alerts hear first when it opens."],
];

export default function Home() {
  return (
    <>
      <header className="nav nav--centre">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">Skip to content</a>
          <a className="nav__logo" href="#top"><span className="mark" data-mark="arc" aria-hidden="true" />CostPerToken</a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item"><a className="nav__link" href="#compare">Compare</a></div>
            <div className="nav__item"><a className="nav__link" href="#sources">Sources</a></div>
            <div className="nav__item"><a className="nav__link" href="#alerts">Alerts</a></div>
            <div className="nav__item"><a className="nav__link" href="#providers">Providers</a></div>
            <div className="nav__item"><a className="nav__link" href="#questions">Questions</a></div>
          </nav>
          <div className="nav__actions"><a className="btn btn--primary" href="#alerts">{MAIN}</a></div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero hero--collage" data-enter="" aria-labelledby="hero-h">
          <div className="wrap"><div className="hero-text grid hero__grid">
            <div className="hero__text span-5">
              <h1 id="hero-h">LLM API prices, ranked by your monthly bill</h1>
              <p className="hero__lead">The cheapest price per token is often not the cheapest bill. CostPerToken ranks every provider of a model by what your traffic would cost each month.</p>
              <div className="btn-row"><a className="btn btn--primary" href="#alerts">{MAIN}{arrow}</a><a className="btn btn--secondary" href="#compare">See a worked example</a></div>
              <p className="hero__proof">Preview with real OpenRouter prices, checked 27 Nov 2026. The calculator opens soon.</p>
            </div>
            <div className="hero__art span-6 start-7" role="img" aria-label="DeepSeek V4.1 Flash on five providers, ranked by monthly bill: DeepInfra cheapest at $74.93">
              <div className="ly-piece ly-piece--main d-win" aria-hidden="true">
                <div className="d-win__bar"><span className="d-win__dots"><i /><i /><i /></span><span>Preview · Support bot sample workload</span></div>
                <div className="d-win__body">
                  <div className="d-side">
                    <span className="is-on"><i />Models</span><span><i />Alerts</span><span><i />Sources</span>
                    <span className="d-side__label">Workloads</span><span><i />Support bot</span><span><i />Nightly batch</span>
                  </div>
                  <div className="d-main">
                    <div className="d-main__head"><h4>DeepSeek V4.1 Flash</h4><span className="cpt-sorted">Sorted by monthly bill</span></div>
                    <div className="d-rows">
                      {flash.map(([name, sub, bill, chip], i) => (
                        <div className="d-row" key={i}><div><b>{name}</b><small>{sub}</small></div><span className="num">{bill}</span><span className={i ? "d-chip d-chip--low" : "d-chip"}>{chip}</span></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              <div className="ly-piece ly-piece--note d-card" aria-hidden="true">
                <div className="d-card__row"><h5>Support bot</h5><span className="d-chip">Ranked</span></div>
                <div className="d-note__line"><i>1</i><span><b>300,000</b> requests a month</span></div>
                <div className="d-note__line"><i>2</i><span><b>2,000</b> in, <b>400</b> out, half cached</span></div>
                <div className="d-note__line"><i>3</i><span>39 routes from <b>$74.93</b> to $1,179.00</span></div>
              </div>
            </div>
          </div></div>
        </section>

        <section className="section" id="compare" aria-labelledby="compare-h">
          <div className="wrap">
            <div className="grid grid--top">
              <h2 id="compare-h" className="span-5">Every route of a model, priced for one workload</h2>
              <div className="span-6 start-7 stack-4">
                <p>A preview with the Support bot sample: 300,000 requests a month, 2,000 tokens in, 400 out, half cached. Left, each model&rsquo;s cheapest route. Right, all six routes for Claude Opus 5.5.</p>
                <a className="link" href="#sources">See where prices come from</a>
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
                <p className="t-lead">Name the model you run. When a provider changes that model's price, you get one email with the old and new price.</p>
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
                  <p className="t-small muted">One email per change. Every email has an unsubscribe link.</p>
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
                  <div className="stage"><div className="at-rise fit" style={v({ "--fit-max": "440px", "--ax": "24px", "--ay": "24px", "--ay-sm": "16px" })} data-ui-loop="">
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

      <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta close--type">
            <div className="section-head">
              <h2 id="close-h">Know when your model gets cheaper</h2>
              <p className="t-small muted">Free. One email per price change.</p>
            </div>
            <a className="btn btn--primary btn--xl btn--wide" href="#alerts">{MAIN}{arrow}</a>
          </div>
          <div className="closing__links">
            <div className="grid">
              <div className="span-6 stack-4">
                <a className="nav__logo" href="#top"><span className="mark" data-mark="arc" aria-hidden="true" />CostPerToken</a>
                <p className="footer__lede">LLM API prices, ranked by your monthly bill.</p>
              </div>
              <div className="span-2 footer__col"><h3>Product</h3><ul><li><a href="#compare">Compare</a></li><li><a href="#alerts">Alerts</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Data</h3><ul><li><a href="#sources">Sources</a></li><li><a href="#providers">Providers</a></li></ul></div>
              <div className="span-2 footer__col"><h3>Help</h3><ul><li><a href="#questions">Questions</a></li></ul></div>
            </div>
            <div className="footer__legal">
              <span>&copy; 2026 CostPerToken. Product names and logos are trademarks of their owners.</span>
            </div>
          </div>
        </div>
      </footer>
      <nav className="actionbar" aria-label="Quick actions"><a className="btn btn--primary" href="#alerts">{MAIN}</a></nav>
    </>
  );
}
