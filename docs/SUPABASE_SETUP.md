# Supabase setup (Phase 3)

No credentials are needed to build the app. The server helpers read env vars lazily and throw a clear error only when an API route is actually called.

## 1. Create the project

1. Create a Supabase project (free tier is sufficient to start).
2. In **SQL Editor → New query**, paste and run `supabase/migrations/0001_initial_schema.sql`.
3. Confirm all tables appear under **Table Editor** and that `public_profiles` exists.

Alternatively, with the Supabase CLI linked:

```bash
supabase link --project-ref <your-ref>
supabase db push
```

## 2. Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Where to find it | Exposure |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your production URL (optional locally) | Public |
| `SUPABASE_URL` | Project Settings → API → Project URL | Public-safe |
| `SUPABASE_ANON_KEY` | Project Settings → API → anon key | Public-safe, RLS-limited |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API → service_role key | **Secret — server only** |
| `AI_API_KEY` | AI provider (Phase 8) | **Secret — server only** |

Add the same values to the Vercel project's Environment Variables before deploying. Never commit `.env.local`.

## 3. Verify RLS

Run in SQL Editor while signed in as a test user:

```sql
-- Should return only your own row (or none before signup)
select * from public.profiles;

-- Should fail: clients cannot write XP
update public.profiles set xp = 999999 where id = auth.uid();

-- Should return your public-safe record
select * from public.public_profiles where id = auth.uid();
```

Expected: the `update` is rejected by column privileges. `xp_transactions`, `daily_claims`, `quiz_attempts`, `user_achievements`, `ai_usage`, and `entitlements` are insertable **only** by server routes using the service-role client.

## 4. Server helper usage (Phase 4+)

```ts
import { getAdminClient } from "@/lib/supabase/server";

const db = getAdminClient(); // server-only; import guarded by `server-only`
```

- `getAdminClient()` — service role, bypasses RLS, for validated server mutations.
- `getAnonClient()` — public reads that respect RLS.
- `getUserClient(accessToken)` — reads as a verified user; token must come from a server-validated session.

## 5. Known dependency note

`npm audit` reports advisories against Next.js 14.x (and its bundled PostCSS). The documented fix is a major upgrade to Next 16, which is **not** part of this phase because it risks the locked UI and current deployment. Track this in Phase 13 (Security audit) and upgrade deliberately after feature work, with a full visual regression check.
