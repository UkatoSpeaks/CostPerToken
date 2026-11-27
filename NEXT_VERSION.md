# Next version: improvement backlog

Things we've agreed to build for a better version of CostPerToken. When we say "the next version should…", add it here, and tick it off once it ships.

## Calculator accuracy

- [ ] **Cache write cost.** `offers.cache_write` is already in the schema, but `monthlyCost` in `src/lib/cost.ts` ignores it. Right now only cache reads are billed. Add a cache write share (tokens written to the cache each month) so prompt-cached workloads aren't shown as cheaper than they really are.
- [ ] **Cache rules per provider.** Some providers cache automatically and some need it switched on. Each has a minimum cacheable prompt size and a cache lifetime (TTL), and some charge more for a longer TTL. Store these per offer so the calculator only gives a cache discount where it can actually happen.
- [ ] **Cache plus batch together.** Check whether each provider lets the batch discount and cache pricing stack, and model it per offer instead of always stacking them.
- [ ] **Long-context price tiers.** Some models charge a higher rate once a prompt passes a token threshold. Add tiered input and output prices.
- [ ] **Reasoning tokens.** Let users enter expected reasoning tokens separately, since they're billed as output but users don't see them.

## Data and trust

- [ ] A source URL and a last-checked date on every price
- [ ] Verified providers only, with grey-market relays flagged or left out
- [ ] A price history chart on each model page, drawn from `price_history`

## Product

- [ ] Quality per dollar ranking (benchmark score divided by monthly cost)
- [ ] Email alerts when a price drops
- [ ] A public JSON API, free tier first, paid tier later
- [ ] SEO pages for each model and for each model-vs-model pair

## Still open from the MVP build order

- [ ] Set up Neon through Vercel, then run `db:migrate`
- [ ] Ingest script for OpenRouter `/api/v1/models`
- [ ] Model pages
- [ ] Calculator UI
- [ ] Alerts

## Later (the revenue ladder)

1. Labelled affiliate links
2. Sponsors and a newsletter
3. A paid API and Pro alerts
4. A B2B cost optimizer that analyses customers' usage logs
