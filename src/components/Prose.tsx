import type { ReactNode } from "react";
import { Header, Footer } from "./site";

/** A plain reading page (privacy, terms): one column, the site's header and footer. */
export default function Prose({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main id="top">
        <section className="section prose" aria-labelledby="prose-h">
          <div className="wrap">
            <div className="prose__body">
              <h1 id="prose-h">{title}</h1>
              <p className="prose__updated">Last updated {updated}</p>
              {children}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
