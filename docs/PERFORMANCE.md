# Performance notes — Phase 14

## Current state
- Production build succeeds; shared First Load JS is ~87 kB, content pages ~313–317 kB.
- All 32 articles and 25 domains are generated at build time (Phase 11 `generateStaticParams`).
- Sitemap and robots are static Route Handlers with hourly/day caching headers.
- New feature pages are lightweight (~99–101 kB First Load JS).

## Deliberate constraints
- The locked UI uses inline Tailwind classes and Google Fonts loaded in the root layout; changing this would alter visual identity.
- `next.config.mjs` keeps images unoptimized because remote backgrounds are CSS `background-image`, not `next/image`. Self-hosting is a future, UI-reviewed task.

## Low-risk improvements applied
- Lazy loading on the only `<img>` element (profile avatar).
- Server-only modules keep Supabase/AI SDK code out of client chunks.
- Catalog adapter is server-first; client pages continue using existing context.

## Future work (requires approval)
- Move article content reads from `TechContext`/localStorage to server components to reduce client bundle.
- Self-host fonts and imagery, then add a strict CSP and enable image optimization.
- Replace in-memory rate limiting with a distributed store.
