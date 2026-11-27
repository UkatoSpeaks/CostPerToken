"use client";

import { useState } from "react";

/** "Which model do you use?" → that model's page, the shortest path from the homepage to a real answer. */
export default function ModelFinder({ models }: { models: [key: string, name: string][] }) {
  const [text, setText] = useState("");
  const [miss, setMiss] = useState(false);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    const q = text.trim().toLowerCase();
    if (!q) return;
    // exact name first, then the best-covered model whose name contains every word typed (the list is sorted that way)
    const words = q.split(/\s+/);
    const hit = models.find(([, n]) => n.toLowerCase() === q) ?? models.find(([k, n]) => words.every((w) => n.toLowerCase().includes(w) || k.includes(w)));
    // A full page load on purpose: the kit's scripts set each page up on load (see eslint.config.mjs).
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    if (hit) location.href = `/models/${hit[0]}`;
    else setMiss(true);
  };

  return (
    <form className="finder" onSubmit={go} role="search" aria-label="Find a model">
      <label htmlFor="finder-q">Which model do you use?</label>
      <div className="finder__row">
        <input id="finder-q" type="text" list="finder-list" value={text} placeholder="Claude Opus 5.5, DeepSeek, Llama 4…"
          onChange={(e) => { setText(e.target.value); setMiss(false); }} autoComplete="off" spellCheck={false} />
        <button className="btn btn--primary" type="submit">See the cheapest provider</button>
      </div>
      <datalist id="finder-list">{models.map(([k, n]) => <option key={k} value={n} />)}</datalist>
      {miss && <p className="finder__miss" role="status">No model by that name yet. <a href="/models">Browse all models</a></p>}
    </form>
  );
}
