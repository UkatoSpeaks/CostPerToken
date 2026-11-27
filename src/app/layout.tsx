import type { Metadata, Viewport } from "next";
import Script from "next/script";

const title = "CostPerToken: LLM API price comparison for developers";
const description =
  "See what every provider charges for the same model, ranked by the monthly bill for your own traffic, with a source link on each price.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
  openGraph: { type: "website", title, description: "Every provider of a model, ranked by your monthly bill.", images: ["/share.jpg"] },
  twitter: { card: "summary_large_image" },
  other: { "site-kind": "software", "page-type": "software" },
  // canonical: add once the domain is live
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#eef0f3" };

const kitCss = ["system.css", "ui/cards.css", "motion/motion.css", "backgrounds/backgrounds.css", "layout/layout.css", "icons/icon.css", "layout/demo.css", "ui/base.css", "ui/window/fragment.css", "ui/notify/fragment.css", "diagrams/diagram.css"];
const kitJs = ["system.js", "motion/motion.js", "layout/layout.js", "diagrams/mount.js"];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The kit's head scripts add classes to <html> before React hydrates.
    <html lang="en" data-type="software" data-radius="sharp" data-ground="sky" data-buttons="solid" data-motion="" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400..700&family=Funnel+Sans:wght@400..600&family=DM+Mono:wght@400;500&display=swap" />
        {kitCss.map((f) => <link key={f} rel="stylesheet" href={`/assets/${f}`} />)}
        <style>{`:root {
  --p-bg: #eef0f3; --p-surface: #e2e5ea; --p-ink: #0b0c0e; --p-muted: #5d6470;
  --p-accent: #1f2de6; --p-accent-ink: #ffffff; --p-action: #1f2de6; --p-action-ink: #ffffff;
  --p-inv-bg: #0b0c0e; --p-inv-surface: #17181a; --p-inv-ink: #eef0f3; --p-inv-muted: #8e8f92;
  --p-inv-accent: #eef0f3; --p-inv-accent-ink: #0b0c0e; --p-inv-action: #eef0f3; --p-inv-action-ink: #0b0c0e;
  --font-display: "Funnel Display", system-ui, sans-serif;
  --font-text: "Funnel Sans", system-ui, sans-serif;
  --font-mono: "DM Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
  --display-weight: 400;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --ly-scale: 0.98;
}`}</style>
        <link rel="stylesheet" href="/page.css" />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter');setTimeout(()=>document.documentElement.classList.add('m-enter-done'),700);document.documentElement.classList.add('mo-js');setTimeout(()=>document.documentElement.classList.add('mo-safe'),2500)" }} />
        <script src="/assets/backgrounds/backgrounds.js" />
        <link rel="modulepreload" href="/assets/moments/moments.js" />
        <link rel="modulepreload" href="/assets/moments/lib.js" />
        <link rel="modulepreload" href="/assets/moments/liquid-type/moment.js" />
      </head>
      <body>
        {children}
        {/* After hydration, so the kit's DOM changes never fight React's. */}
        {kitJs.map((f) => <Script key={f} type="module" src={`/assets/${f}`} strategy="afterInteractive" />)}
      </body>
    </html>
  );
}
