# Supabase setup (Phase 3)

No credentials are needed to build the app. The server helpers read env vars lazily and throw a clear error only when an API route is actually called.

## 1. Create the project

1. Create a Supabase project (free tier is sufficient to start).
2. In **SQL Editor → New query**, paste and run `supabase/migrations/0001_initial_schema.sql`.
3. Run `supabase/migrations/0002_treasure_functions.sql` (server-only XP and daily-claim functions).
4. Run `supabase/migrations/0003_quiz_challenges.sql` (attempts, challenge answers, completion functions).
5. Run `supabase/migrations/0004_achievements_activity.sql` (domain activity, event functions, achievement seed).
6. Confirm all tables appear under **Table Editor** and that `public_profiles` exists.

Quizzes work without seeding: `lib/modules/quiz/generator.ts` derives deterministic questions from real catalog metadata on the server, and answers are validated server-side. Editorially authored quizzes and daily challenges can be added to the `quizzes`, `questions` and `challenges` tables later.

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
| `NEXT_PUBLIC_SUPABASE_URL` | Project Settings → API → Project URL | Public-safe |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project Settings → API → anon key | Public-safe, RLS-limited |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API → service_role key | **Secret — server only** |
| `AI_API_KEY` | AI provider | **Secret — server only** |
| `AI_BASE_URL` | OpenAI-compatible endpoint (optional) | Public config |
| `AI_MODEL` | Model id (optional) | Public config |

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

## 4. Grant admin access

Admin is a **server-side** role claim. Sign up first, then run (as `postgres` in SQL Editor):

```sql
update auth.users
set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'::jsonb
where email = 'your-account@example.com';
```

`middleware.ts` verifies both the session and `app_metadata.role === 'admin'` on every `/admin` request. Without Supabase env vars, the middleware allows access only in development; production fails closed.

User accounts and profiles are available at `/profile` (noindex). Signup/login go through `POST /api/auth/signup` and `POST /api/auth/login`; sessions are httpOnly cookies managed by `@supabase/ssr`.

## 5. Server helper usage (Phase 4+)

```ts
import { getAdminClient } from "@/lib/supabase/server";

const db = getAdminClient(); // server-only; import guarded by `server-only`
```

- `getAdminClient()` — service role, bypasses RLS, for validated server mutations.
- `getAnonClient()` — public reads that respect RLS.
- `getUserClient(accessToken)` — reads as a verified user; token must come from a server-validated session.

## 6. Known dependency note

`npm audit` reports advisories against Next.js 14.x (and its bundled PostCSS). The documented fix is a major upgrade to Next 16, which is **not** part of this phase because it risks the locked UI and current deployment. Track this in Phase 13 (Security audit) and upgrade deliberately after feature work, with a full visual regression check.
