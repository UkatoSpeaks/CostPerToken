"use client";

import { useEffect, useMemo, useState } from "react";
import { monthlyCost, type Workload } from "@/lib/cost";
import { perM, usd, sourceName } from "@/lib/format";

type Row = [number, string, string, number, number, number | null, number | null, number | null, number];
type Data = { checkedAt: string; models: [string, string][]; offers: Row[]; sources: string[] };
type Offer = { model: number; provider: string; detail: string; input: number; output: number; cacheRead: number | null; batchInput: number | null; batchOutput: number | null; source: string; monthly: number; batchRate: boolean };

const ROWS = 12; // routes shown before "Show all"
const DEFAULTS = { m: "deepseek-v4-1-flash", r: 300000, i: 2000, o: 400, c: 50, b: false };

/** A whole number from a field; empty or invalid reads as 0 so the table never shows NaN. */
const num = (s: string) => Math.max(0, Number(s.replace(/[,_\s]/g, "")) || 0);

export default function Calculator() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [typed, setTyped] = useState<string | null>(null); // what is in the model box while someone types
  const [model, setModel] = useState(DEFAULTS.m);
  const [requests, setRequests] = useState(String(DEFAULTS.r));
  const [inTok, setInTok] = useState(String(DEFAULTS.i));
  const [outTok, setOutTok] = useState(String(DEFAULTS.o));
  const [cache, setCache] = useState(String(DEFAULTS.c));
  const [batch, setBatch] = useState(DEFAULTS.b);
  const [ready, setReady] = useState(false); // the shared link's workload has been read
  const [showAll, setShowAll] = useState(false);

  // Load prices, then apply any workload shared in the URL.
  useEffect(() => {
    const applyLink = () => {
      const q = new URLSearchParams(location.search);
      if (q.get("m")) setModel(q.get("m")!);
      if (q.get("r")) setRequests(q.get("r")!);
      if (q.get("i")) setInTok(q.get("i")!);
      if (q.get("o")) setOutTok(q.get("o")!);
      if (q.get("c")) setCache(q.get("c")!);
      if (q.get("b") === "1") setBatch(true);
      setReady(true);
    };
    fetch("/data/calc.json")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: Data) => { applyLink(); setData(d); })
      .catch(() => { applyLink(); setFailed(true); });
  }, []);

  const index = useMemo(() => new Map(data?.models.map(([k], i) => [k, i]) ?? []), [data]);
  const byName = useMemo(() => new Map(data?.models.map(([k, n]) => [n.toLowerCase(), k]) ?? []), [data]);
  const modelText = typed ?? data?.models[index.get(model) ?? -1]?.[1] ?? model;

  const w: Workload = { requestsPerMonth: num(requests), inputTokens: num(inTok), outputTokens: num(outTok), cacheHitRate: Math.min(100, num(cache)) / 100, batch };

  // Keep the URL in step, so a workload can be shared as a link.
  useEffect(() => {
    if (!ready) return; // never overwrite a shared link before reading it
    const q = new URLSearchParams({ m: model, r: requests, i: inTok, o: outTok, c: cache, ...(batch ? { b: "1" } : {}) });
    history.replaceState(null, "", `?${q}`);
  }, [ready, model, requests, inTok, outTok, cache, batch]);

  const priced: Offer[] = useMemo(() => {
    if (!data) return [];
    return data.offers.map(([m, provider, detail, input, output, cacheRead, batchInput, batchOutput, s]) => {
      const price = { input, output, cacheRead, batchDiscount: null, batchInput, batchOutput };
      return { model: m, provider, detail, input, output, cacheRead, batchInput, batchOutput, source: data.sources[s], monthly: monthlyCost(w, price), batchRate: batchInput != null && batchOutput != null };
    });
    // w's fields are the real inputs; the object itself is new each render
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, w.requestsPerMonth, w.inputTokens, w.outputTokens, w.cacheHitRate, w.batch]);

  const mi = index.get(model);
  const routes = priced.filter((o) => o.model === mi).sort((a, b) => a.monthly - b.monthly);
  const cheapestPerModel = useMemo(() => {
    const best = new Map<number, Offer>();
    for (const o of priced) if (o.monthly > 0 && (!best.has(o.model) || o.monthly < best.get(o.model)!.monthly)) best.set(o.model, o);
    return [...best.values()].sort((a, b) => a.monthly - b.monthly).slice(0, 10);
  }, [priced]);

  const pickModel = (text: string) => {
    setTyped(text);
    const key = byName.get(text.trim().toLowerCase()) ?? (index.has(text.trim()) ? text.trim() : undefined);
    if (key) { setModel(key); setTyped(null); setShowAll(false); }
  };

  const top = routes[0], last = routes.at(-1);
  const checked = data ? new Date(data.checkedAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "";

  return (
    <div className="calc grid grid--top">
      <form className="calc__form span-4" onSubmit={(e) => e.preventDefault()} aria-label="Your workload">
        <div className="field"><label htmlFor="c-model">Model</label>
          <input id="c-model" type="text" list="c-models" value={modelText} onChange={(e) => pickModel(e.target.value)} autoComplete="off" spellCheck={false} />
          <datalist id="c-models">{data?.models.map(([k, n]) => <option key={k} value={n} />)}</datalist>
          {data && mi == null && <p className="calc__hint">Pick a model from the list; {data.models.length.toLocaleString()} have token prices.</p>}
        </div>
        <div className="field"><label htmlFor="c-req">Requests a month</label>
          <input id="c-req" type="text" inputMode="numeric" value={requests} onChange={(e) => setRequests(e.target.value)} /></div>
        <div className="calc__pair">
          <div className="field"><label htmlFor="c-in">Input tokens</label>
            <input id="c-in" type="text" inputMode="numeric" value={inTok} onChange={(e) => setInTok(e.target.value)} /></div>
          <div className="field"><label htmlFor="c-out">Output tokens</label>
            <input id="c-out" type="text" inputMode="numeric" value={outTok} onChange={(e) => setOutTok(e.target.value)} /></div>
        </div>
        <div className="field"><label htmlFor="c-cache">Share of input served from cache, %</label>
          <input id="c-cache" type="text" inputMode="numeric" value={cache} onChange={(e) => setCache(e.target.value)} /></div>
        <label className="calc__check"><input type="checkbox" checked={batch} onChange={(e) => setBatch(e.target.checked)} /> Send as batch jobs (results within 24 hours)</label>
        <p className="calc__hint">Tokens are per request; count reasoning tokens as output. Cache writes and long-context tiers are not priced in yet.</p>
      </form>

      <div className="calc__results span-8">
        {failed && <p className="calc__summary">The price list did not load. Reload the page to try again.</p>}
        {!data && !failed && <p className="calc__summary">Loading prices…</p>}
        {data && top && last && (
          <p className="calc__summary" aria-live="polite">
            Cheapest of {routes.length} route{routes.length > 1 ? "s" : ""}: <b>{top.provider}</b> at <b>{usd.format(top.monthly)}</b> a month.
            {routes.length > 1 && top.monthly > 0 && <> The dearest costs {usd.format(last.monthly)}, {(last.monthly / top.monthly).toFixed(1)}× as much.</>}
          </p>
        )}
        {data && mi != null && (
          <div className="calc__table" role="table" aria-label={`Routes for ${modelText}, cheapest first`}>
            <div className="calc__row calc__row--head" role="row">
              <span role="columnheader">Provider</span><span role="columnheader">Input</span><span role="columnheader">Output</span><span role="columnheader">Cache read</span><span role="columnheader">Month</span>
            </div>
            {(showAll ? routes : routes.slice(0, ROWS)).map((o, i) => (
              <div className="calc__row" role="row" key={i}>
                <span role="cell" className="calc__who"><b>{o.provider}</b><small>{[o.detail, o.input === 0 && o.output === 0 ? "free tier, rate-limited" : "", batch && !o.batchRate ? "no batch rate" : ""].filter(Boolean).join(" · ")}{o.detail || (o.input === 0 && o.output === 0) || (batch && !o.batchRate) ? " · " : ""}<a href={o.source}>{sourceName(o.source)}</a></small></span>
                <span role="cell" data-label="Input">{perM(batch && o.batchRate ? o.batchInput : o.input)}</span>
                <span role="cell" data-label="Output">{perM(batch && o.batchRate ? o.batchOutput : o.output)}</span>
                <span role="cell" data-label="Cache read">{perM(o.cacheRead)}</span>
                <span role="cell" data-label="Month" className="calc__bill">{usd.format(o.monthly)}</span>
              </div>
            ))}
          </div>
        )}
        {routes.length > ROWS && (
          <button type="button" className="btn btn--secondary calc__more" onClick={() => setShowAll(!showAll)} aria-expanded={showAll}>
            {showAll ? `Show the ${ROWS} cheapest` : `Show all ${routes.length} routes`}
          </button>
        )}
        {data && <p className="calc__hint">Prices per 1M tokens, checked {checked}. Each row links its source.</p>}
        {data && mi != null && <p><a className="link" href={`/models/${model}`}>All {modelText} prices, with cache writes and batch rates</a></p>}

        {data && cheapestPerModel.length > 0 && (
          <>
            <h2 className="calc__h2">Cheapest models for this workload</h2>
            <p className="calc__hint">By price alone. Models differ in quality, context and speed.</p>
            <ol className="calc__models">
              {cheapestPerModel.map((o) => (
                <li key={o.model}>
                  <button type="button" onClick={() => { setModel(data.models[o.model][0]); setTyped(null); setShowAll(false); }}>{data.models[o.model][1]}</button>
                  <span>{o.provider}</span><b>{usd.format(o.monthly)}</b>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>
    </div>
  );
}
