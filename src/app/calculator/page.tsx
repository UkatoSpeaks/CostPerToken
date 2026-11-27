import type { Metadata } from "next";
import { Header, Footer } from "@/components/site";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "LLM API cost calculator: every provider ranked by your monthly bill | CostPerToken",
  description: "Enter your requests, tokens and cache hit rate. See what each provider of a model would charge you a month, cheapest first, with the source of every price.",
  alternates: { canonical: "/calculator" },
  openGraph: { title: "LLM API cost calculator | CostPerToken", description: "Every provider of a model, ranked by what your traffic would cost each month.", url: "/calculator", images: ["/share.jpg"] },
};

export default function CalculatorPage() {
  return (
    <>
      <Header current="/calculator" />
      <main id="top">
        <section className="section calc-page" aria-labelledby="calc-h">
          <div className="wrap">
            <div className="section-head">
              <h1 id="calc-h">LLM API cost calculator</h1>
              <p>Describe your traffic and every provider of the model is ranked by what you would pay each month. Change any number and the ranking updates.</p>
            </div>
            <Calculator />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
