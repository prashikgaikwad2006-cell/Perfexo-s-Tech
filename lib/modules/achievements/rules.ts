import type { AchievementRule } from "@/lib/supabase/types";

/** Pure achievement rule evaluation — no database or UI dependencies. */
export interface AchievementStats {
  articles_read: number;
  quizzes_completed: number;
  streak_days: number;
  games_played: number;
  space_activities: number;
  code_activities: number;
}

export function metricValue(rule: AchievementRule, stats: AchievementStats): number {
  return Number(stats[rule.metric] ?? 0);
}

export function isUnlocked(rule: AchievementRule, stats: AchievementStats): boolean {
  const value = metricValue(rule, stats);
  return rule.op === "==" ? value === rule.value : value >= rule.value;
}

export function achievementProgress(rule: AchievementRule, stats: AchievementStats) {
  const current = metricValue(rule, stats);
  return {
    current,
    target: rule.value,
    percent: Math.min(100, Math.round((current / Math.max(1, rule.value)) * 100)),
  };
}
