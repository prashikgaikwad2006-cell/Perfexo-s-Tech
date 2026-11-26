# Security audit — Phase 13

## Controls implemented

| Area | Control | Status |
|---|---|---|
| Secrets | `lib/env/server.ts` + `server-only` guard; client bundle scan clean | ✅ |
| AI | Server-only proxy `/api/ask-perfexo`; key never sent to browser | ✅ |
| Auth | Supabase SSR httpOnly cookies; `auth.getUser()` verified server-side | ✅ |
| Admin | `middleware.ts` checks session + server role claim; production fails closed | ✅ |
| Database | RLS on every table; column-level grants block XP/coin/plan writes | ✅ |
| Rewards | SQL functions are `SECURITY DEFINER`, service-role only; idempotency + PK guards | ✅ |
| Input | Validators for email/password/username/URLs; answer keys sanitised | ✅ |
| Rate limits | In-process fixed windows on auth, AI, quiz, challenge, game, article endpoints | ✅ |
| Headers | `nosniff`, referrer policy, frame options, permissions policy | ✅ |
| Public profiles | `public_profiles` view exposes only non-sensitive fields | ✅ |

## Open items / accepted risks

1. **Next.js 14 advisories.** `npm audit` reports critical/high advisories in Next 14.x and bundled PostCSS. The documented fix is a major upgrade to Next 16, which is deferred to protect the locked UI and current Vercel deployment. Schedule a dedicated upgrade with visual regression testing.
2. **In-memory rate limits.** Per-instance only. For multi-instance production, replace with a distributed store (Upstash or Supabase table) — architecture already centralised in `lib/server/rate-limit.ts`.
3. **Legacy admin CRUD.** `/admin` still edits localStorage. Now gated by middleware; migration to server routes should happen alongside an admin UI review (no visual redesign without approval).
4. **CSP.** A strict Content-Security-Policy is not yet enabled because Google Fonts and remote Unsplash imagery are part of the locked design. Evaluate after those assets are self-hosted.

## Verification checklist

```bash
npm run build
Select-String -Path ".next/static/chunks/*.js" -Pattern "AI_API_KEY|SUPABASE_SERVICE_ROLE_KEY"
```
No matches expected.
