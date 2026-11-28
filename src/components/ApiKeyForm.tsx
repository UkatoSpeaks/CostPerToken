"use client";

import { useState, type FormEvent } from "react";

/** Asks /api/v1/keys for a free key and shows it on the page with a ready-to-run request. */
export default function ApiKeyForm({ site }: { site: string }) {
  const [state, setState] = useState<{ busy?: boolean; key?: string; error?: string; copied?: boolean }>({});

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState({ busy: true });
    try {
      const res = await fetch("/api/v1/keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), building: f.get("building"), website: f.get("website") }),
      });
      const data = await res.json();
      setState(res.ok ? { key: data.key } : { error: data.error ?? "Something went wrong. Try again." });
    } catch {
      setState({ error: "Couldn't reach the server. Check your connection and try again." });
    }
  }

  if (state.key) {
    const call = `curl "${site}/api/v1/prices?key=${state.key}"`;
    return (
      <div className="apikey__done" role="status">
        <p className="apikey__label">Your API key</p>
        <div className="apikey__key">
          <code>{state.key}</code>
          <button className="btn btn--secondary" type="button" onClick={() => navigator.clipboard.writeText(state.key!).then(() => setState({ ...state, copied: true }))}>
            {state.copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="apikey__label">Try it</p>
        <pre className="apikey__call"><code>{call}</code></pre>
        <p className="t-small muted">Keep the key somewhere safe; we can&rsquo;t show it again. Lost it? Just get a new one.</p>
      </div>
    );
  }

  return (
    <form className="apikey__form" onSubmit={submit}>
      {/* Only bots fill this hidden field; the server refuses them. */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cpt-trap" />
      <div className="field"><label htmlFor="key-email">Email</label>
        <input id="key-email" name="email" type="email" autoComplete="email" inputMode="email" required /></div>
      <div className="field"><label htmlFor="key-building">What are you building? (optional)</label>
        <input id="key-building" name="building" type="text" autoComplete="off" maxLength={500} /></div>
      <div className="btn-row"><button className="btn btn--primary" type="submit" disabled={state.busy}>{state.busy ? "Getting your key…" : "Get my free key"}</button></div>
      {state.error && <p className="form__status apikey__error" role="alert">{state.error}</p>}
      <p className="t-small muted">Free, no card. We use your email only to tell you about API changes. See <a href="/privacy">Privacy</a>.</p>
    </form>
  );
}
