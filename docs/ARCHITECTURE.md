# PERFEXO Technology 2.0 — Architecture

**Status:** Phase 2 (approved). UI is locked; this document describes how functionality is added without visual changes.

## 1. Guiding principle

```
Existing UI + existing content  =  untouched foundation
New functionality               =  new modules behind existing design language
```

Every new feature must be reachable through existing navigation patterns (navbar, footer, cards, modal) using the existing Tailwind tokens in `tailwind.config.ts`. No new theme, no component-library swap, no redesign.

## 2. Layer map

```
┌──────────────────────────────────────────────────────────────────────┐
│  PRESENTATION (locked)                                               │
│  app/**  components/**  context/TechContext.tsx                      │
│  Editorial monochrome UI, client components, responsive drawer       │
├──────────────────────────────────────────────────────────────────────┤
│  CATALOG ADAPTER (new, low-risk)                                     │
│  lib/catalog/**  — canonical, typed view over existing data/**        │
│  Normalises TechnologyArticle + MasterTechnologyArticle without      │
│  rewriting any existing article file.                                │
├──────────────────────────────────────────────────────────────────────┤
│  FEATURE MODULES (new, incremental)                                  │
│  lib/modules/treasure | quiz | achievements | ai | arcade | lab      │
│  Pure domain logic + interfaces. UI-agnostic. Unit-testable.         │
├──────────────────────────────────────────────────────────────────────┤
│  SERVER / API (new)                                                  │
│  app/api/** Route Handlers — the ONLY place authoritative writes,    │
│  AI provider calls, rate limits and admin actions may happen.        │
├──────────────────────────────────────────────────────────────────────┤
│  DATA (new)                                                          │
│  Supabase Postgres + Auth + Row Level Security.                      │
│  Static TS encyclopedia files remain the editorial source of truth.  │
├──────────────────────────────────────────────────────────────────────┤
│  EXTERNAL                                                            │
│  AI provider (server-side key only), future payment/ads providers.   │
└──────────────────────────────────────────────────────────────────────┘
```

## 3. Data flow

### 3.1 Today (read-only encyclopedia)

```
data/*.ts → data/index.ts → TechContext (client, localStorage) → pages
```

### 3.2 Target (progression loop)

```
READ   article (static catalog, SEO-rendered)
  ↓
PLAY   quiz / daily challenge (client component, existing card styles)
  ↓        POST /api/quiz/attempt  (server validates answers + score)
EARN   XP transaction written server-side only
  ↓
LEVEL  derived from XP; badges/achievements evaluated server-side
  ↓
RETURN daily treasure claim gated by server date + unique constraint
```

**Rule:** the client never sends XP, coin, level, streak, or reward values. It sends intent (e.g. `"quizAttempt"`, `"claimDaily"`). The server computes and returns the authoritative result.

## 4. Module boundaries

| Module | Owns | Does NOT own |
|---|---|---|
| `catalog` | Canonical article view, category mapping, related links | Rendering, progression |
| `treasure` | XP, levels, coins, streak, daily claim rules | Database writes (API owns those) |
| `quiz` | Question/attempt scoring, XP award calculation | UI, reward persistence |
| `achievements` | Rule definitions + evaluation against stats | Granting XP directly |
| `ai` | Prompt building, article-recommendation matching | Provider keys, rate-limit storage |
| `arcade` | Game registry, anti-farm caps | Game UI internals |
| `lab` | Project catalogue shape | Payments/downloads (future only) |

## 5. Server API conventions

- Route Handlers under `app/api/**`, always validate input (Zod or hand-rolled narrow validators).
- Auth via Supabase Auth session verified **on the server** (never trust a client-supplied user id).
- Every mutating endpoint is idempotent where possible and rate-limited.
- Admin endpoints check a server-side role claim; hiding the navbar link is not security.
- AI provider key lives only in server environment variables; client calls `/api/ask-perfexo`.

## 6. SEO strategy (UI-neutral)

Existing pages are client components, so per-route metadata is added with **server layout files that simply return `children`** — zero DOM/visual change:

- `app/<route>/layout.tsx` → static `metadata` export.
- `app/technologies/[domain]/[slug]/layout.tsx` → dynamic `generateMetadata(params)` + `TechArticle` JSON-LD.
- `app/sitemap.ts`, `app/robots.ts` → Next.js Metadata route files.
- Root layout gains `metadataBase`, Open Graph, Twitter card, canonical, and Organization/WebSite JSON-LD.
- `/admin` and `/welcome` are `robots: noindex`.

Later (Phase 11): article wrapper refactor to enable static generation (`generateStaticParams`) without altering the rendered markup.

## 7. Compatibility guarantees

- Existing routes and URLs stay valid; new routes are additive.
- `localStorage` keys `perfexo_technologies`, `perfexo_domains`, `perfexo_bookmarks` keep working.
- No content file in `data/` is rewritten during Phase 2.
- No dependencies added; build must stay green after every phase.

## 8. Verification per phase

1. `npm run build` → success, no new route regressions.
2. `git status` → only intended files changed.
3. Visual spot-check against locked UI tokens (same classes, no new palette/fonts).
4. Smoke-test affected routes (`curl`/browser) and confirm existing features still work.
