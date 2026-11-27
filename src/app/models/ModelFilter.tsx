"use client";

import { useEffect, useState } from "react";

/**
 * Filters and sorts the model rows the server already rendered (data-ml-row), so the
 * 1,600-row list ships once as plain HTML links and still answers a search instantly.
 */
export default function ModelFilter({ total }: { total: number }) {
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("routes");
  const [shown, setShown] = useState(total);

  useEffect(() => {
    const list = document.querySelector<HTMLElement>("[data-ml-list]");
    if (!list) return;
    const rows = [...list.querySelectorAll<HTMLElement>("[data-ml-row]")];
    const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let n = 0;
    for (const r of rows) {
      const hit = words.every((w) => r.dataset.name!.includes(w) || r.dataset.key!.includes(w));
      r.hidden = !hit;
      if (hit) n++;
    }
    const by: Record<string, (a: HTMLElement, b: HTMLElement) => number> = {
      routes: (a, b) => +b.dataset.routes! - +a.dataset.routes! || a.dataset.name!.localeCompare(b.dataset.name!),
      bill: (a, b) => +a.dataset.bill! - +b.dataset.bill!,
      name: (a, b) => a.dataset.name!.localeCompare(b.dataset.name!),
    };
    list.append(...rows.sort(by[sort]));
    // The count is read from the DOM this effect just changed, so it has to be set here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setShown(n);
  }, [q, sort]);

  return (
    <div className="ml__tools">
      <div className="field"><label htmlFor="ml-q">Find a model</label>
        <input id="ml-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="claude, llama 4, deepseek…" autoComplete="off" spellCheck={false} /></div>
      <div className="field"><label htmlFor="ml-sort">Sort by</label>
        <select id="ml-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="routes">Most providers</option>
          <option value="bill">Cheapest monthly bill</option>
          <option value="name">Name, A to Z</option>
        </select></div>
      <p className="calc__hint" aria-live="polite">{shown === total ? `${total.toLocaleString()} models` : `${shown.toLocaleString()} of ${total.toLocaleString()} models`}</p>
    </div>
  );
}
