# Feedback log

Every piece of feedback from launch onwards, to learn who CostPerToken resonates with and what to build next.
Roles only, no names: this repo is public.

## Log

| Date | Channel | Who (role) | What they said | What it tells us |
|---|---|---|---|---|
| 2026-11-28 | LinkedIn comment | GTM and user acquisition consultant for AI tools and SaaS | "18x for same model?? That's crazy." Put that number at the top of the homepage; share the 51-provider breakdown on r/LocalLLaMA. | The price spread is the hook that stops people. Lead with it on the homepage. An expert in acquisition independently recommends r/LocalLLaMA. |
| 2026-11-28 | LinkedIn comment | AI video specialist and content creator (20K+ Instagram) | The $64.80 vs $1,179 gap is what they'll remember; input price alone is a poor guide once output and caching count. Plans to run their own support workload through it before renewing an API provider. | The core insight (bill, not rate) lands with non-developers who pay for AI. There is intent to use the calculator at renewal time, so a "compare before you renew" message may work. |
| 2026-11-28 | Reddit comment, r/indiehackersindia | Account promoting a marketing tool (ParseStream), likely self-promotion | "Your tool's value is definitely clear." For the first 100 users: niche subreddits, relevant Discords, one-on-one outreach to early adopters. | Weak signal: probably a promo comment. The channel advice (niche Discords, 1:1 outreach) matches the LinkedIn experience, so it is worth testing. |
| 2026-11-28 | Reddit comment | Developer (skeptical) | "Doesn't OpenRouter already have a sort by price? What does this solve?" | The first question informed developers ask is how we differ from OpenRouter. Our answer (ranked by the bill, not the token price; direct providers beyond OpenRouter; batch and cache) is not on the homepage, so people have to ask. |
| 2026-11-28 | Reddit reply | Developer (same skeptic) | Our reply "makes no sense": OpenRouter pricing equals going direct minus a ~5% markup; "try to reply normally instead of offloading everything to Claude." | Right for closed models (Claude, GPT): OpenRouter price is about the same as direct plus a small fee, so do not claim a big saving there. The real value is open models hosted by many companies (DeepSeek V4.1 Flash about $40 to $1,179 across 51 hosts). Long, polished replies read as AI-written and cost trust; reply short and in our own voice. |

## Traffic

| Week | Visitors | Page views | Bounce | Top sources | Notes |
|---|---|---|---|---|---|
| Launch, to 28 Nov 2026 | 47 | 65 | 81% | Hacker News 18, Reddit 4, LinkedIn 1, Google 1 | 46 saw the homepage, 7 opened the calculator, 3 the models list. Few went past the homepage, so we added homepage hooks (live price-gap line, model finder, gap cards, clickable live window). |
| Last 7 days, to 28 Nov 2026 (day 2) | 143 | 373 | 70% | Hacker News 20, Reddit 10 (web and app), Google 2, LinkedIn 1, Facebook 1 | After the homepage hooks: pages per visit 1.4 to 2.6, bounce 81% to 70%. Calculator 12, models list 9, plus visits to unlinked model pages (Claude Sonnet 4.6, Command A Plus, Cogito Qwen 14B), so people search and explore. 59% Linux suggests some bots or crawlers. Desktop 84%; US 74%, India 13%. |

## Patterns so far

- **The spread is the hook.** Both comments quote the same-model price gap (18×, $64.80 vs $1,179). It is the most memorable fact we have.
- **The audience is wider than developers.** Both commenters are in AI marketing or content, not engineering, yet they pay for AI APIs.
- **The use moment is renewal or switching.** People will check before committing to a provider.
- **"Why not just OpenRouter?" is the first objection from developers.** Expect it everywhere; answer it before they ask.
- **Lead with open models, not Claude or GPT.** For closed models the providers charge about the same; the big gaps are on open models (DeepSeek, GLM, Llama) hosted by many companies.
- **Keep replies short and personal.** Long polished answers get called out as AI-written.

## Ideas from feedback

- [x] Put the live spread ("same model, up to N× different monthly bill", with the real cheapest and dearest) at the top of the homepage, updated daily. *(Both comments, 2026-11-28)*
- [ ] Post the full 51-provider DeepSeek breakdown on r/LocalLLaMA once the Reddit account has enough karma. *(GTM consultant, 2026-11-28)*
- [ ] Consider a "Check before you renew your AI provider" angle in posts. *(AI video specialist, 2026-11-28)*
- [ ] Answer "how is this different from OpenRouter's price sort?" on the homepage or in the FAQ: ranked by your bill, direct providers beyond OpenRouter, batch and cache. *(Reddit comment, 2026-11-28)*
- [ ] Find 2 or 3 Discord servers where people build with AI APIs and share in their showcase channels. *(Reddit comment, 2026-11-28)*

## How to add an entry

Paste the comment to Claude with where it came from, or add a row yourself: date, channel, the person's role (never their name), what they said, and what it tells us. Update "Patterns so far" when something repeats.
