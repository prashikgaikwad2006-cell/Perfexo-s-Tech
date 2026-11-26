# PERFEXO Technology 2.0 — Proposed Data Model (Supabase)

**Status:** Design only. No tables are created in Phase 2. This is the blueprint for Phase 3.

## 1. Ownership split

| Data | Source of truth | Notes |
|---|---|---|
| Article content (18-part research) | `data/*.ts` static files | Immutable in repo; CMS/admin is a later migration |
| Users, progression, attempts, rewards | Supabase Postgres | Authoritative, RLS-protected |
| Quiz/challenge/achievement definitions | Supabase tables (seeded, admin-managed) | Data-driven, no code edits to add new ones |
| Project catalogue (Lab) | Supabase table (seeded) | Reuses card UI |

## 2. Entities (planned tables)

```
profiles           1──1 auth.users        (public display data only)
xp_transactions    N──1 profiles          (append-only ledger; source of level)
quizzes            1──N questions
quizzes            N──1 technology_slug  (logical link, no FK to static data)
quiz_attempts      N──1 profiles, N──1 quizzes
challenges         1──N challenge_days (or computed daily rotation)
daily_claims       N──1 profiles  UNIQUE(user_id, claim_date)
achievements       1──N user_achievements
user_achievements  UNIQUE(user_id, achievement_id)
badges             N──M profiles          (cosmetic unlocks)
game_sessions      N──1 profiles, N──1 games
games              1──N game definitions
lab_projects       (standalone catalogue)
ai_usage           N──1 profiles          (rate limiting + quotas)
notifications      N──1 profiles
entitlements       1──1 profiles          (future FREE / PERFEXO+; no billing yet)
```

## 3. Key field sketches

```ts
profiles {
  id uuid PK -> auth.users.id
  username text UNIQUE
  avatar_url text?
  xp integer default 0          // denormalised cache, recomputable from xp_transactions
  coins integer default 0
  streak_days integer default 0
  last_active_date date?
  articles_read integer default 0
  quizzes_completed integer default 0
  games_played integer default 0
  plan text default 'free'      // future: 'perfexo_plus'
  created_at timestamptz
}

xp_transactions {
  id uuid PK
  user_id uuid -> profiles.id
  amount integer
  reason text                   // 'quiz' | 'daily' | 'game' | 'achievement'
  source_id text?               // quiz id / challenge id, idempotency key source
  created_at timestamptz
  UNIQUE(user_id, reason, source_id, created_at::date)  // anti-farm
}

quizzes {
  id uuid PK
  slug text UNIQUE
  title text
  technology_slug text?         // link to catalog article
  domain_id text
  difficulty text
  xp_reward integer
  is_active boolean
}

questions {
  id uuid PK
  quiz_id uuid -> quizzes.id
  prompt text
  choices jsonb                 // [{id, text}]
  correct_choice_id text
  explanation text?
  position integer
}

quiz_attempts {
  id uuid PK
  user_id uuid -> profiles.id
  quiz_id uuid -> quizzes.id
  score integer
  total integer
  xp_awarded integer
  completed_at timestamptz
}

daily_claims {
  user_id uuid -> profiles.id
  claim_date date
  reward_xp integer
  reward_coins integer
  streak_bonus integer
  PRIMARY KEY (user_id, claim_date)   // prevents repeat claims
}

achievements {
  id uuid PK
  code text UNIQUE              // FIRST_EXPLORER, BRAIN_MASTER, ...
  title text
  description text
  rule jsonb                    // { metric: 'quizzes_completed', op: '>=', value: 100 }
  xp_reward integer
  icon text                     // lucide icon name, no new icon set
}

user_achievements {
  user_id uuid, achievement_id uuid, unlocked_at timestamptz
  PRIMARY KEY (user_id, achievement_id)
}

lab_projects {
  id uuid PK
  slug text UNIQUE
  category text                 // android | web | ai | games | open-source | tools | templates
  title text, description text
  screenshot_urls jsonb
  demo_url text?, github_url text?
  download_url text?, price_cents integer default 0   // future only
  is_public boolean
}
```

## 4. Indexes

- `xp_transactions(user_id, created_at desc)`
- `quiz_attempts(user_id, completed_at desc)`, `quiz_attempts(quiz_id)`
- `daily_claims(user_id, claim_date desc)`
- `ai_usage(user_id, created_at desc)`
- `lab_projects(category, is_public)`
- `profiles(username)` (unique), `profiles(xp desc)` for leaderboards

## 5. Row Level Security (RLS)

- `profiles`: public SELECT of **allowlisted columns only** (username, avatar, xp, level-derived, achievements). Email, coins breakdown, and private stats are never exposed publicly — use a restricted view `public_profiles`.
- All write policies: `auth.uid() = user_id` only.
- `quizzes`, `challenges`, `achievements`, `lab_projects`: public SELECT where `is_active/is_public = true`; writes only via service-role server routes with admin role check.
- `xp_transactions`, `daily_claims`, `quiz_attempts`: INSERT only from server (service role); clients cannot UPDATE/DELETE.
- Admin role stored in a server-only table/claim; never inferred from a hidden UI link.

## 6. Level curve (initial proposal)

```
level(n) = floor(sqrt(xp / 100)) + 1
XP to next = 100 * n^2   (cumulative)
```
Kept in `lib/modules/treasure` as a pure function so it can be tuned without DB changes.

## 7. Anti-abuse rules

- One daily claim per `(user_id, claim_date)` — enforced by primary key, not client state.
- XP transactions carry idempotency keys; duplicate quiz submissions do not double-award.
- Game rewards capped per game per day; no XP for incomplete sessions.
- AI rate limits stored server-side per user; provider key never sent to client.
