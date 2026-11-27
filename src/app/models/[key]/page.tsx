import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Header, Footer } from "@/components/site";
import { checkedOn, model, pricedModels, routesFor, SAMPLE, type Route } from "@/lib/data";
import { perM, sourceName, tokens, usd } from "@/lib/format";
import { iconFor, makerOf } from "@/lib/makers";

export const dynamicParams = false;
export const generateStaticParams = () => pricedModels().map((m) => ({ key: m.key }));

export async function generateMetadata({ params }: PageProps<"/models/[key]">): Promise<Metadata> {
  const { key } = await params;
  const m = model(key);
  if (!m) return {};
  const routes = routesFor(key);
  const cheapest = routes[0];
  const minIn = Math.min(...routes.map((r) => r.input!));
  const minOut = Math.min(...routes.map((r) => r.output!));
  const title = `${m.name} API pricing: ${routes.length} provider${routes.length > 1 ? "s" : ""} compared | CostPerToken`;
  const description = `${m.name} costs from ${perM(minIn)} input and ${perM(minOut)} output per 1M tokens. Cheapest route for a sample chat workload: ${cheapest.providerName}, ${usd.format(cheapest.monthly)} a month. Every price with its source.`;
  return {
    title, description,
    alternates: { canonical: `/models/${key}` },
    openGraph: { title, description, url: `/models/${key}`, images: ["/share.jpg"] },
  };
}

const family = (key: string) => key.split("-")[0];

function detail(r: Route) {
  const bits = [r.quantization, r.regions.length ? r.regions.join(", ") : null, r.input === 0 && r.output === 0 ? "free tier, rate-limited" : null];
  return bits.filter(Boolean).join(" · ");
}

export default async function ModelPage({ params }: PageProps<"/models/[key]">) {
  const { key } = await params;
  const m = model(key);
  if (!m) notFound();
  const routes = routesFor(key);
  const top = routes[0], last = routes.at(-1)!;
  const minIn = Math.min(...routes.map((r) => r.input!));
  const minOut = Math.min(...routes.map((r) => r.output!));
  const context = Math.max(0, ...routes.map((r) => r.context ?? 0)) || m.context;
  const batchRoutes = routes.filter((r) => r.batchInput != null).length;
  const related = pricedModels()
    .filter((x) => x.key !== key && family(x.key) === family(key))
    .map((x) => ({ x, bill: routesFor(x.key)[0]?.monthly ?? Infinity }))
    .sort((a, b) => a.bill - b.bill)
    .slice(0, 8);

  return (
    <>
      <Header />
      <main id="top">
        <section className="section mp" aria-labelledby="mp-h">
          <div className="wrap">
            <div className="section-head">
              <div className="mp__title">
                <img className="mp__icon" src={iconFor(key)} alt={makerOf(key)?.name ?? ""} width="40" height="40" />
                <h1 id="mp-h">{m.name} API pricing</h1>
              </div>
              {makerOf(key) && <p className="mp__maker">Made by {makerOf(key)!.name}</p>}
              <p>
                {routes.length} provider route{routes.length > 1 ? "s" : ""}, checked {checkedOn()}. For a sample chat workload, the cheapest is{" "}
                <b>{top.providerName}</b> at <b>{usd.format(top.monthly)}</b> a month
                {routes.length > 1 && top.monthly > 0 && last.monthly > top.monthly ? <>; the dearest costs {usd.format(last.monthly)}, {(last.monthly / top.monthly).toFixed(1)}× as much.</> : "."}
              </p>
            </div>

            <dl className="mp__facts">
              <div><dt>Input from</dt><dd>{perM(minIn)}</dd></div>
              <div><dt>Output from</dt><dd>{perM(minOut)}</dd></div>
              <div><dt>Context up to</dt><dd>{tokens(context)} tokens</dd></div>
              <div><dt>Batch rates</dt><dd>{batchRoutes ? `${batchRoutes} route${batchRoutes > 1 ? "s" : ""}` : "None listed"}</dd></div>
            </dl>

            <div className="btn-row mp__actions">
              <a className="btn btn--primary" href={`/calculator?m=${key}`}>Calculate for your traffic</a>
              <a className="btn btn--secondary" href="/#alerts">Get price alerts</a>
            </div>

            <h2 className="mp__h2">Every route, cheapest first</h2>
            <p className="calc__hint">
              Prices per 1M tokens. Month is the sample workload: {SAMPLE.requestsPerMonth.toLocaleString()} requests, {SAMPLE.inputTokens.toLocaleString()} tokens in and {SAMPLE.outputTokens} out per request, half the input cached. Cache writes are not counted.
            </p>
            <div className="mp__table" role="table" aria-label={`${m.name} routes, cheapest first`}>
              <div className="mp__row mp__row--head" role="row">
                {["Provider", "Input", "Output", "Cache read", "Cache write", "Batch in / out", "Context", "Month"].map((h) => <span role="columnheader" key={h}>{h}</span>)}
              </div>
              {routes.map((r, i) => (
                <div className="mp__row" role="row" key={i}>
                  <span role="cell" className="calc__who">
                    <b>{r.providerName}</b>
                    <small>{detail(r)}{detail(r) ? " · " : ""}<a href={r.sourceUrl}>{sourceName(r.sourceUrl)}</a></small>
                  </span>
                  <span role="cell" data-label="Input">{perM(r.input)}</span>
                  <span role="cell" data-label="Output">{perM(r.output)}</span>
                  <span role="cell" data-label="Cache read">{perM(r.cacheRead)}</span>
                  <span role="cell" data-label="Cache write">{perM(r.cacheWrite)}</span>
                  <span role="cell" data-label="Batch">{r.batchInput != null ? `${perM(r.batchInput)} / ${perM(r.batchOutput)}` : "—"}</span>
                  <span role="cell" data-label="Context">{tokens(r.context)}</span>
                  <span role="cell" data-label="Month" className="calc__bill">{usd.format(r.monthly)}</span>
                </div>
              ))}
            </div>

            {related.length > 0 && (
              <>
                <h2 className="mp__h2">Other {m.name.split(" ")[0]} models</h2>
                <ul className="mp__related">
                  {related.map(({ x, bill }) => (
                    <li key={x.key}><a href={`/models/${x.key}`}><img className="ml__icon" src={iconFor(x.key)} alt="" width="20" height="20" loading="lazy" />{x.name}</a><span>from {usd.format(bill)} a month</span></li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
