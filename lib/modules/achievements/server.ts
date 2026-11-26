import "server-only";
import { getAdminClient } from "@/lib/supabase/server";
import { awardXp } from "@/lib/modules/treasure/server";
import { achievementProgress, isUnlocked, type AchievementStats } from "./rules";

const SPACE_DOMAINS = new Set(["aerospace-space", "space-technology"]);
const CODE_DOMAINS = new Set([
  "artificial-intelligence",
  "electronics",
  "robotics-automation",
  "communication",
]);

export async function getUserStats(userId: string): Promise<AchievementStats> {
  const db = getAdminClient();
  const [profileResult, activityResult] = await Promise.all([
    db
      .from("profiles")
      .select("articles_read, quizzes_completed, games_played, streak_days")
      .eq("id", userId)
      .maybeSingle(),
    db.from("user_domain_activity").select("domain_id, article_reads, quiz_completions"),
  ]);

  const profile = profileResult.data;
  let space = 0;
  let code = 0;

  for (const row of activityResult.data ?? []) {
    const total = Number(row.article_reads ?? 0) + Number(row.quiz_completions ?? 0);
    if (SPACE_DOMAINS.has(row.domain_id)) space += total;
    if (CODE_DOMAINS.has(row.domain_id)) code += total;
  }

  return {
    articles_read: Number(profile?.articles_read ?? 0),
    quizzes_completed: Number(profile?.quizzes_completed ?? 0),
    games_played: Number(profile?.games_played ?? 0),
    streak_days: Number(profile?.streak_days ?? 0),
    space_activities: space,
    code_activities: code,
  };
}

/** Called after progression events. Idempotent; data-driven from the DB. */
export async function evaluateUserAchievements(userId: string): Promise<string[]> {
  const db = getAdminClient();
  const [stats, achievementResult] = await Promise.all([
    getUserStats(userId),
    db
      .from("achievements")
      .select("id, code, rule, xp_reward")
      .eq("is_active", true),
  ]);

  const unlocked: string[] = [];
  for (const achievement of achievementResult.data ?? []) {
    const rule = achievement.rule as { metric: keyof AchievementStats; op: ">=" | "=="; value: number };
    if (!rule || !isUnlocked(rule, stats)) continue;

    const { error } = await db.from("user_achievements").upsert(
      { user_id: userId, achievement_id: achievement.id },
      { onConflict: "user_id,achievement_id", ignoreDuplicates: true }
    );
    if (error) continue;

    unlocked.push(achievement.code);
    if (Number(achievement.xp_reward) > 0) {
      await awardXp(userId, Number(achievement.xp_reward), "achievement", achievement.code);
    }
  }

  return unlocked;
}

export interface AchievementView {
  code: string;
  title: string;
  description: string;
  icon: string | null;
  unlocked: boolean;
  progress: { current: number; target: number; percent: number };
}

export async function getAchievementsForUser(userId: string): Promise<AchievementView[]> {
  const db = getAdminClient();
  const [achievementResult, unlockedResult, stats] = await Promise.all([
    db
      .from("achievements")
      .select("id, code, title, description, icon, rule")
      .eq("is_active", true),
    db.from("user_achievements").select("achievement_id").eq("user_id", userId),
    getUserStats(userId),
  ]);

  const unlockedIds = new Set((unlockedResult.data ?? []).map((row) => row.achievement_id));

  return (achievementResult.data ?? []).map((achievement) => {
    const rule = achievement.rule as Parameters<typeof achievementProgress>[0];
    return {
      code: achievement.code,
      title: achievement.title,
      description: achievement.description,
      icon: achievement.icon,
      unlocked: unlockedIds.has(achievement.id),
      progress: achievementProgress(rule, stats),
    };
  });
}
