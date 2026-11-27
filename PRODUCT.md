# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Developers and small teams who pay for LLM APIs in an app they run. They are choosing a model and a provider (the lab itself, a cloud that resells it, or a host running an open model) and want the lowest monthly bill for their own traffic. They arrive knowing roughly which models they want and are comparing where to run them.

Later audience, not yet served: engineering leads and finance at companies with large LLM spend, the buyers of a planned B2B cost optimizer.

## Product Purpose

CostPerToken compares what every provider charges for the same model and ranks the routes by the monthly bill for the user's workload (requests a month, input and output tokens, cache hit rate, batch or not). Success means a developer leaves knowing which route to use and what it will cost, and comes back through price-drop alerts when that answer changes.

It competes with tokenpricing.co, which has broad coverage (724 models, 273 providers) but contradictory data, unlabelled columns, grey-market relays listed with no warning, a weak calculator, and no accounts, alerts or API.

## Positioning

Ranked by your bill, not by price per token. The cheapest input price is often not the cheapest route: on DeepSeek V4.1 Flash, Wafer charges least for input, yet DeepInfra bills $13.81 a month less for a chat workload (OpenRouter data, 27 Nov 2026). Every price carries its source and the date it was checked.

## Operating Context

- Users enter a workload and read a ranked list of routes for one model, or the cheapest route per model.
- Prices are per 1M tokens: input, output, cache read, cache write, and batch discount where offered. Reasoning tokens bill as output.
- Data today comes from OpenRouter's public model API (`/api/v1/models` and per-model `/endpoints`). The plan is to add each provider's own pricing page.
- Price-drop alerts by email keep users returning. A JSON API for agents, routers and cost dashboards is planned.

## Capabilities and Constraints

Built:
- Landing page (Next.js 16 static export, `src/app/page.tsx`, `public/page.css`, taste-skill kit in `public/assets`).
- Cost function `monthlyCost` / `rank` in `src/lib/cost.ts`, with tests.
- Drizzle schema for providers, models, offers, price history and alerts (`src/db/schema.ts`). The database is not connected yet.

Not built yet, so never present these as live:
- The price-alert form posts to a stand-in `mailto:` on `.example`; no email service is connected.
- No model pages, calculator UI, data ingest, accounts or JSON API.
- Cache write cost, long-context price tiers and per-provider cache rules are not yet modelled (`NEXT_VERSION.md`).

Terminology: a "route" is one provider's offer of one model; a "workload" is the user's traffic profile; prices are always per 1M tokens.

## Brand Commitments

- Name: CostPerToken.
- Commitments chosen by Claude when the user delegated the choice; all four are recorded as binding:
  1. Verified providers only. Grey-market relays, such as ones paid only in crypto, stay off the list or are clearly flagged.
  2. Every price shows its source link and the date it was checked. A price that can't be traced to a source is not shown.
  3. Referral links are always labelled and never change the ranking.
  4. The core answer is the monthly bill for the user's workload, not the price per token.

## Evidence on Hand

- Real price data: OpenRouter API fetch of 27 Nov 2026 (477 models; per-route prices for about ten models, including DeepSeek V4.1 Flash with 39 routes, from $74.93 to $1,179.00 a month for the sample workload).
- Sample workload used on the site, "Support bot": 300,000 requests a month, 2,000 tokens in, 400 out, half cached.
- Pre-launch: there are no users, customers, testimonials, quotes, press, usage counts or benchmarks. None may be invented.

## Product Principles

1. Trust over coverage: fewer providers with sourced, dated prices beat a long list of unverifiable ones.
2. Answer the bill, not the rate: every comparison resolves to what the user would pay for their own workload.
3. Show the maths: the formula and inputs behind a ranking are visible and checkable.
4. Earn the return visit: alerts and fresh data bring users back, not dark patterns.
5. Never fabricate: no invented prices, users, proof or features presented as live.
