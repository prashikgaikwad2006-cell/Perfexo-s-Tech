# Production deployment (Phase 16)

## Pre-flight
1. `npm run build` succeeds locally.
2. `npm start` + `npm run test:smoke` passes.
3. Apply all migrations in `supabase/migrations/` (0001 → 0005) in order.
4. Set Vercel environment variables (see `.env.example` and `docs/SUPABASE_SETUP.md`):
   - `NEXT_PUBLIC_SITE_URL` (production domain)
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (secret)
   - `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL` (optional; secret key)
5. Grant the founder account admin role with the SQL in `docs/SUPABASE_SETUP.md` §4.

## Deploy
- Push `perfexo-2.0` to GitHub, then deploy/import in Vercel (project `perfexo-s-tech`).
- Vercel auto-detects Next.js; no build-command change required.
- Confirm env vars are set for Production, not just Preview.

## Post-deploy verification
- `npm run test:smoke` with `BASE_URL=https://<production-domain>`.
- Check `/sitemap.xml` canonical URLs use the production domain.
- Verify `/admin` redirects for non-admin users and is `noindex`.
- Verify `/profile`, `/ask`, `/quiz/<slug>`, `/challenge`, `/arcade`, `/lab` return 200.
- Confirm the locked homepage design is unchanged (visual spot-check desktop + mobile).

## Rollback
The previous production commit is `cc9a507` on `main`. The `perfexo-2.0` branch is additive; redeploy that commit if a critical regression appears. No content files were deleted.
