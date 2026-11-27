"use client";

/**
 * Sun/moon switch. The site is light by default; the head script in layout.tsx applies dark before
 * first paint only when the visitor chose it here. This flips the theme and remembers the choice.
 * Both icons are rendered and CSS shows the right one, so server and browser HTML always match.
 */
export default function ThemeToggle() {
  const flip = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    root.dataset.tone = next; // the kit reads its page tone once on load; keep it in step
    try { localStorage.setItem("theme", next); } catch {}
  };
  return (
    <button className="theme-toggle" type="button" onClick={flip} aria-label="Switch between light and dark theme">
      <svg className="theme-toggle__moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>
      <svg className="theme-toggle__sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
    </button>
  );
}
