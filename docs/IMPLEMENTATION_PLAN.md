# PERFEXO Technology 2.0 — Implementation Plan

Based on the actual repository audit (2026-11-26). Branch: `perfexo-2.0`.

## Status legend
`[x]` done · `[~]` in progress · `[ ]` pending · `[!]` blocked by decision

---

### Phase 0 — Safety checkpoint `[x]`
- [x] Audit repo, confirm no source edits during audit
- [x] Create branch `perfexo-2.0`
- [x] Commit pre-existing user edits (`083b231`)

### Phase 1 — Full audit `[x]`
- [x] Framework, structure, routes, data, auth, deployment, UI, risks
- [x] Baseline `npm run build` green (13 routes)

### Phase 2 — Architecture + UI-neutral SEO `[x]`
- [x] `docs/ARCHITECTURE.md`, `docs/DECISIONS.md`, `docs/DATA_MODEL.md`
- [x] Canonical catalog adapter (`lib/catalog`)
- [x] SEO helpers (`lib/seo/site.ts`)
- [x] `app/sitemap.ts`, `app/robots.ts`
- [x] Per-route server metadata layouts (zero visual change)
- [x] JSON-LD (Organization/WebSite + TechArticle)
- [x] Verify build + route smoke test (15 routes, all HTTP 200, identical page bundle sizes)
- [x] Visual regression spot-check (no page/component styling changed; only invisible metadata + JSON-LD)
- [x] Checkpoint commit on branch `perfexo-2.0`

### Phase 3 — Database/data model `[~]`
- [x] SQL migration with all planned tables, indexes and constraints (`supabase/migrations/0001_initial_schema.sql`)
- [x] RLS policies + column-level privileges + `public_profiles` view
- [x] Server-only env helper and Supabase clients (`lib/env`, `lib/supabase`)
- [x] Setup guide (`docs/SUPABASE_SETUP.md`) and `.env.example`
- [x] Build verified with no env vars present
- [ ] Create Supabase project, apply migration, add env vars (user action)
- [ ] Seed quiz/achievement definitions from validated content (Phase 6/7)

### Phase 4 — Authentication + profile `[~]`
- [x] Server-verified sessions via `@supabase/ssr` (httpOnly cookies)
- [x] Auth Route Handlers: signup, login, logout, session + rate limiting
- [x] `/profile` page using existing card/typography patterns (no navbar/footer changes)
- [x] Own-profile GET/PATCH API with server-verified user id
- [x] Admin protected in `middleware.ts` (session + server role claim; production fails closed)
- [x] Graceful fallback when Supabase is not configured
- [x] Build verified with no env vars present
- [ ] Apply env vars in Supabase/Vercel and test live flows (user action)
- [ ] Migrate admin CRUD from localStorage to server routes (Phase 13/14 with admin UI review)

### Phase 5 — Treasure `[~]`
- [x] `lib/modules/treasure` pure rules (XP, level, coins, streak)
- [x] SQL functions `award_xp` / `claim_daily_reward` (security definer, service-role only)
- [x] `POST /api/treasure/daily-claim` + `GET /api/treasure/status`
- [x] XP ledger + derived level; no client-trusted numbers
- [x] Daily claim panel on `/profile` using existing card/pill styles
- [ ] Apply migration 0002 in Supabase and test live claim flow (user action)

### Phase 6 — Quiz + daily challenges `[~]`
- [x] Reusable quiz engine (`lib/modules/quiz`) with server-only answer validation
- [x] Catalog-derived deterministic quizzes (no fabricated facts) as fallback
- [x] `/quiz/[slug]` UI + `/api/quiz/[slug]` + `POST /api/quiz/attempt`
- [x] Daily challenge API + `/challenge` UI + one-claim-per-day function
- [x] Correct answers never sent to the browser
- [ ] Seed editorial quizzes/challenges in Supabase (user action, optional)

### Phase 7 — Achievements `[~]`
- [x] Data-driven rules from DB (`0004_achievements_activity.sql` seed)
- [x] Pure rule evaluator + server-side evaluation after read/quiz/daily events
- [x] Domain activity tracking (space / code activity metrics)
- [x] Article-read XP hook on existing article pages (no UI change)
- [x] Achievement cards on `/profile` using existing styles
- [ ] Apply migration 0004 in Supabase and test live unlock flow (user action)

### Phase 8 — Ask Perfexo `[~]`
- [x] Server-only AI proxy `POST /api/ask-perfexo` (OpenAI-compatible fetch, no SDK)
- [x] Rate limiting + per-user daily quotas from `entitlements` / `ai_usage`
- [x] Article recommendation injection via `lib/catalog`
- [x] `/ask` chat UI, voice input and text-to-speech where supported
- [x] Offline catalog mode when no AI key is configured (no fabricated answers)
- [ ] Add AI_API_KEY in Vercel for live generated answers (user action)

### Phase 9 — Arcade `[~]`
- [x] Game registry + server-capped XP sessions (`0005_arcade.sql`)
- [x] `/arcade` page with Reaction game; other games registered as coming soon
- [ ] Apply migration 0005 and test live XP cap (user action)

### Phase 10 — PERFEXO Lab `[~]`
- [x] Project catalogue API + `/lab` page with category filters
- [x] Demo/GitHub/download fields; price field reserved, no payments
- [ ] Publish projects via admin (user action)

### Phase 11 — SEO completion `[~]`
- [x] `generateStaticParams` for domain and article routes (no markup change)
- [x] Sitemap includes all indexable routes; noindex for private/game/AI pages
- [x] Canonical + Open Graph + JSON-LD verified
- [ ] Editorial internal-linking enrichment (ongoing content work)

### Phase 12 — AdSense readiness `[~]`
- [x] Privacy Policy, Terms, Contact, Editorial policy pages (About already exists)
- [x] Honest content: no filler pages, no fabricated sources
- [ ] Periodic reference quality review (editorial, ongoing)

### Phase 13 — Security audit `[~]`
- [x] RLS, column grants, server auth on mutations, rate limits (see `docs/SECURITY.md`)
- [x] Secret scan clean; security headers configured
- [ ] Next.js major upgrade (deferred, documented)

### Phase 14 — Performance `[~]`
- [x] Static generation, lightweight feature routes, lazy avatar, server-only modules
- [ ] Bundle reduction via server-side catalog reads (deferred, needs UI review)

### Phase 15 — Testing `[~]`
- [x] `npm run build` green after every phase
- [x] `scripts/smoke-test.mjs` + `npm run test:smoke`
- [ ] Mobile/desktop visual spot-check in browser

### Phase 16 — Deployment `[ ]`
- [x] `docs/DEPLOYMENT.md` with env vars and verification steps
- [ ] User action: set Vercel env vars, apply migrations, deploy, post-deploy smoke test

---

## Phase exit checklist (every phase)
1. `npm run build` passes.
2. Existing routes/features still work.
3. UI tokens and layout unchanged (compare against locked design).
4. No new secrets in client code.
5. `git status` matches intended changes only.
