import type { Metadata } from "next";
import Prose from "@/components/Prose";
import { CONTACT } from "@/components/site";

export const metadata: Metadata = {
  title: "Terms | CostPerToken",
  description: "The terms for using CostPerToken: prices are for comparison, may be out of date, and the provider's own price always wins.",
  alternates: { canonical: "/terms" },
};

export default function Terms() {
  return (
    <Prose title="Terms" updated="27 November 2026">
      <p>By using CostPerToken you agree to these terms. They are short on purpose.</p>

      <h2>Prices are for comparison</h2>
      <p>We collect prices from public sources, listed on every row with the date we checked them. Providers change their prices without notice, and a source can be wrong. Before you commit to a provider, confirm the price on that provider&rsquo;s own page; it always wins over ours.</p>

      <h2>Estimates, not quotes</h2>
      <p>The monthly bills shown are estimates from the numbers you enter and the rates we list. They leave out taxes, cache writes, long-context tiers and any other charges a provider adds, so your real bill can differ.</p>

      <h2>Referral links</h2>
      <p>There are no referral links on the site today. If we add any, each one will be labelled, and none will change the order of a ranking.</p>

      <h2>Using the data</h2>
      <p>You are welcome to quote our prices with a link to the page you took them from. Please do not copy the site or its data in bulk.</p>

      <h2>No warranty</h2>
      <p>CostPerToken is provided as it is, free of charge, without any warranty. We are not liable for decisions made using it.</p>

      <h2>Contact</h2>
      <p>Questions about these terms: <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
    </Prose>
  );
}
