import type { Metadata } from "next";
import { Header, Footer } from "@/components/site";
import { checkedOn, pricedModels, routesFor } from "@/lib/data";
import { perM, tokens, usd } from "@/lib/format";
import ModelFilter from "./ModelFilter";
import { iconFor, makerOf } from "@/lib/makers";

export const metadata: Metadata = {
  title: "All LLM API prices: every model, every provider | CostPerToken",
  description: "Token prices for every AI model we track, each with its cheapest provider, input and output price per 1M tokens, context window and a sample monthly bill.",
  alternates: { canonical: "/models" },
  openGraph: { title: "Every LLM API price | CostPerToken", url: "/models", images: ["/share.jpg"] },
};

export default function ModelsPage() {
  const rows = pricedModels().map((m) => {
    const routes = routesFor(m.key);
    return {
      key: m.key, name: m.name, routes: routes.length, cheapest: routes[0],
      minIn: Math.min(...routes.map((r) => r.input!)), minOut: Math.min(...routes.map((r) => r.output!)),
      context: Math.max(0, ...routes.map((r) => r.context ?? 0)) || m.context,
    };
  }).sort((a, b) => b.routes - a.routes || a.name.localeCompare(b.name));
  const providers = new Set(rows.flatMap((r) => routesFor(r.key).map((x) => x.provider))).size;

  return (
    <>
      <Header current="/models" />
      <main id="top">
        <section className="section mp" aria-labelledby="ml-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="ml-h">Every LLM API price</h1>
              <p>{rows.length.toLocaleString()} models from {providers} providers, checked {checkedOn()}. Month is a sample chat workload of 300,000 requests; open a model for every route, or price your own traffic in the calculator.</p>
            </div>
            <ModelFilter total={rows.length} />
            <div className="mp__table ml__table" role="table" aria-label="All models">
              <div className="ml__row mp__row--head" role="row">
                {["Model", "Cheapest route", "Input from", "Output from", "Context", "Month"].map((h) => <span role="columnheader" key={h}>{h}</span>)}
              </div>
              <div data-ml-list="">
                {rows.map((r) => (
                  <div className="ml__row" role="row" key={r.key} data-ml-row="" data-name={r.name.toLowerCase()} data-key={r.key} data-routes={r.routes} data-bill={r.cheapest.monthly}>
                    <span role="cell" className="ml__model"><img className="ml__icon" src={iconFor(r.key)} alt="" width="20" height="20" loading="lazy" /><span className="calc__who"><a href={`/models/${r.key}`}><b>{r.name}</b></a><small>{makerOf(r.key)?.name ? `${makerOf(r.key)!.name} · ` : ""}{r.routes} route{r.routes > 1 ? "s" : ""}</small></span></span>
                    <span role="cell" data-label="Cheapest">{r.cheapest.providerName}</span>
                    <span role="cell" data-label="Input">{perM(r.minIn)}</span>
                    <span role="cell" data-label="Output">{perM(r.minOut)}</span>
                    <span role="cell" data-label="Context">{tokens(r.context)}</span>
                    <span role="cell" data-label="Month" className="calc__bill">{usd.format(r.cheapest.monthly)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
