import type { ReactNode } from "react";
import ThemeToggle from "./ThemeToggle";

/** The site's public address. Change this one line when a custom domain is added. */
export const SITE = "https://costpertoken.vercel.app";
export const MAIN = "Get price alerts";
/** Public contact for data requests, as the owner chose (also where Formspree sends sign-ups). */
export const CONTACT = "chaudharyanurag801@gmail.com";
const NAV = [
  ["/calculator", "Calculator"],
  ["/models", "Models"],
  ["/api", "API"],
  ["/#sources", "Sources"],
  ["/#alerts", "Alerts"],
  ["/#questions", "Questions"],
];

/** The fixed bar every page shares; `current` marks the page you are on. */
export function Header({ current }: { current?: string }) {
  return (
    <header className="nav nav--centre">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="/"><span className="mark" data-mark="arc" aria-hidden="true" />CostPerToken</a>
        <nav className="nav__links" aria-label="Main">
          {NAV.map(([href, label]) => (
            <div className="nav__item" key={href}>
              <a className="nav__link" href={href} aria-current={current === href ? "page" : undefined}>{label}</a>
            </div>
          ))}
        </nav>
        <div className="nav__actions"><ThemeToggle /><a className="btn btn--primary" href="/#alerts">{MAIN}</a></div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </button>
      </div>
    </header>
  );
}

/** The dark footer; a page may put its closing call (`close`) above the links. */
export function Footer({ close }: { close?: ReactNode }) {
  return (
    <footer className="footer closing footer--dark ground-inverse" id="contact" aria-labelledby={close ? "close-h" : undefined}>
      <div className="wrap">
        {close}
        <div className="closing__links">
          <div className="grid">
            <div className="span-6 stack-4">
              <a className="nav__logo" href="/"><span className="mark" data-mark="arc" aria-hidden="true" />CostPerToken</a>
              <p className="footer__lede">LLM API prices, ranked by your monthly bill.</p>
            </div>
            <div className="span-2 footer__col"><h3>Product</h3><ul><li><a href="/calculator">Calculator</a></li><li><a href="/models">Models</a></li><li><a href="/#alerts">Alerts</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Data</h3><ul><li><a href="/#sources">Sources</a></li><li><a href="/#providers">Providers</a></li><li><a href="/api">Price API</a></li></ul></div>
            <div className="span-2 footer__col"><h3>Help</h3><ul><li><a href="/#questions">Questions</a></li></ul></div>
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 CostPerToken. Product names and logos are trademarks of their owners.</span>
            <span><a href="/privacy">Privacy</a> &nbsp; <a href="/terms">Terms</a></span>
          </div>
        </div>
      </div>
    </footer>
  );
}
