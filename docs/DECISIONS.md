# Architecture Decision Records (ADRs)

| ADR | Decision | Status |
|---|---|---|
| 001 | Keep the existing UI locked | Accepted |
| 002 | Supabase + Next.js Route Handlers as the server layer | Accepted |
| 003 | All progression values are server-authoritative | Accepted |
| 004 | Add features as incremental modules with no UI rewrite | Accepted |
| 005 | Normalise article shapes with an adapter, not a data rewrite | Accepted |
| 006 | Add SEO via server metadata layouts, not UI changes | Accepted |
| 007 | No payments, ads, or subscriptions yet — architecture hooks only | Accepted |
| 008 | No fabricated content or unverified source claims | Accepted |
| 009 | sitemap/robots as Route Handlers (not Metadata route files) | Accepted |

---

## ADR-001 — The existing UI is locked

**Context:** The monochrome editorial design is the product identity.
**Decision:** No changes to colours, fonts, spacing, borders, shadows, icons, layout, components, or responsive behaviour. New features reuse existing Tailwind tokens and component patterns.
**Consequences:** Some modern conveniences (component libraries, design tokens refactor) are deliberately rejected. Visual regression checks are mandatory.

## ADR-002 — Supabase + Route Handlers

**Context:** Need auth, a database, RLS, and secure AI proxying; Vercel deployment already in place.
**Decision:** Supabase (Postgres, Auth, RLS) accessed through Next.js Route Handlers. Client never holds service-role keys.
**Consequences:** Add `@supabase/supabase-js` only in Phase 3/4. Env vars: `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server only), `AI_API_KEY` (server only). Never prefix secrets with `NEXT_PUBLIC_`.

## ADR-003 — Server-authoritative rewards

**Context:** XP/coins/streaks are gameable if computed in the browser.
**Decision:** Server computes all rewards and validates all attempts. Unique constraints enforce one daily claim per user per day. XP is append-only transactions; level is derived.
**Consequences:** Slightly more API work; prevents simple abuse and enables future leaderboards.

## ADR-004 — Incremental modules

**Context:** Ten feature areas requested; all must feel like one platform.
**Decision:** Add `lib/modules/<feature>` + route folders incrementally. No big-bang rewrite. Reuse `TechContext`, `SearchModal`, card/button class strings.
**Consequences:** Some temporary duplication during migration is acceptable.

## ADR-005 — Canonical catalog adapter

**Context:** `TechnologyArticle` (legacy UI shape) and `MasterTechnologyArticle` (18-part research shape) coexist; many `any` casts.
**Decision:** Add `lib/catalog` to expose a typed canonical view. Existing `data/` files and pages are untouched; new modules consume the canonical view.
**Consequences:** Single place to add future fields (quiz ids, Lab links, references) without touching 32 article files.

## ADR-006 — SEO without UI change

**Context:** All pages are client components; only root metadata exists.
**Decision:** Server layout files export metadata and JSON-LD while returning `children` unchanged. Add sitemap/robots route files.
**Consequences:** Per-article metadata works without converting the existing article renderer. Full static generation is deferred to Phase 11.

## ADR-007 — Monetization deferred

**Context:** Future FREE/PERFEXO+ tiers requested, ads and payments explicitly not requested.
**Decision:** Model entitlement fields and feature flags only. No ad code, no checkout, no subscription UI.
**Consequences:** Schema includes forward-compatible fields (e.g. `plan`) but no billing integration.

## ADR-009 — sitemap/robots as Route Handlers

**Context:** Next.js 14's metadata-route loader embeds the absolute project path in a single-quoted JS string. The local project path `C:\Perfexo's tech` contains an apostrophe, which breaks the generated loader and fails the build.
**Decision:** Serve `/sitemap.xml` and `/robots.txt` from standard Route Handlers (`app/sitemap.xml/route.ts`, `app/robots.txt/route.ts`) returning XML/text.
**Consequences:** Same public URLs and SEO behaviour; build works locally and on Vercel; no change to the project folder name.

## ADR-008 — Content integrity

**Context:** AdSense readiness requires original, useful, sourced content.
**Decision:** Keep existing references, validate before claiming peer-review, never generate filler pages, and surface sources in the existing article reference section.
**Consequences:** Content expansion is editorial work, not scripted page generation.
