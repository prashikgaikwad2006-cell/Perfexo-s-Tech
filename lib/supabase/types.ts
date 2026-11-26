/** Row shapes mirrored from supabase/migrations/0001_initial_schema.sql. */

export interface Profile {
  id: string;
  username: string;
  avatar_url: string | null;
  xp: number;
  coins: number;
  streak_days: number;
  last_active_date: string | null;
  articles_read: number;
  quizzes_completed: number;
  games_played: number;
  created_at: string;
  updated_at: string;
}

export interface PublicProfile {
  id: string;
  username: string;
  avatar_url: string | null;
  xp: number;
  level: number;
  streak_days: number;
  created_at: string;
}

export interface Quiz {
  id: string;
  slug: string;
  title: string;
  technology_slug: string | null;
  domain_id: string | null;
  difficulty: "Foundational" | "Intermediate" | "Advanced";
  xp_reward: number;
  is_active: boolean;
}

export interface Question {
  id: string;
  quiz_id: string;
  position: number;
  prompt: string;
  choices: { id: string; text: string }[];
  correct_choice_id: string;
  explanation: string | null;
}

export interface AchievementRule {
  metric:
    | "articles_read"
    | "quizzes_completed"
    | "streak_days"
    | "games_played"
    | "space_activities"
    | "code_activities";
  op: ">=" | "==";
  value: number;
}

export interface Achievement {
  id: string;
  code: string;
  title: string;
  description: string;
  rule: AchievementRule;
  xp_reward: number;
  icon: string | null;
  is_active: boolean;
}

export interface DailyClaim {
  user_id: string;
  claim_date: string;
  reward_xp: number;
  reward_coins: number;
  streak_bonus: number;
  claimed_at: string;
}

export interface LabProject {
  id: string;
  slug: string;
  category: "android" | "web" | "ai" | "games" | "open-source" | "tools" | "templates" | "source-code";
  title: string;
  description: string;
  screenshot_urls: string[];
  demo_url: string | null;
  github_url: string | null;
  download_url: string | null;
  price_cents: number;
  is_public: boolean;
}
