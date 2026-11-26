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

### Phase 9 — Arcade `[ ]`
- [ ] Game registry + XP caps + session validation
- [ ] Add games incrementally; no mass rollout

### Phase 10 — PERFEXO Lab `[ ]`
- [ ] Project catalogue + categories using existing grids
- [ ] Architecture hooks for demo/GitHub/download/purchase (no payments)

### Phase 11 — SEO completion `[ ]`
- [ ] `generateStaticParams` for article routes (no markup change)
- [ ] Internal linking/related-technology enrichment
- [ ] Validate canonical/OpenGraph output

### Phase 12 — AdSense readiness `[ ]`
- [ ] Privacy Policy, Terms, About, Contact, Editorial policy
- [ ] Reference/source quality review (no fabricated sources)

### Phase 13 — Security audit `[ ]`
- [ ] RLS verification, server auth on every mutation, rate limits
- [ ] Secret scan; confirm no keys in client bundle

### Phase 14 — Performance `[ ]`
- [ ] Move catalog reads server-side where possible; reduce bundle
- [ ] Image strategy and lazy loading (visual output unchanged)

### Phase 15 — Testing `[ ]`
- [ ] Build, route smoke tests, feature tests, mobile/desktop check

### Phase 16 — Deployment `[ ]`
- [ ] Vercel env vars + production build + post-deploy verification

---

## Phase exit checklist (every phase)
1. `npm run build` passes.
2. Existing routes/features still work.
3. UI tokens and layout unchanged (compare against locked design).
4. No new secrets in client code.
5. `git status` matches intended changes only.
