/** Pure Treasure rules. No database or UI dependencies. */

export const DAILY_BASE_XP = 10;
export const DAILY_BASE_COINS = 5;
export const MAX_STREAK_BONUS = 30;

/** level 1 = 0 XP, level 2 = 100 XP, level 3 = 400 XP, ... */
export function levelFromXp(xp: number): number {
  return Math.floor(Math.sqrt(Math.max(xp, 0) / 100)) + 1;
}

export function xpForLevel(level: number): number {
  const target = Math.max(1, Math.floor(level));
  return 100 * (target - 1) * (target - 1);
}

export function streakBonus(streakDays: number): number {
  return Math.min(Math.max(Math.floor(streakDays), 0), MAX_STREAK_BONUS);
}

export function progressToNext(xp: number) {
  const level = levelFromXp(xp);
  const current = xpForLevel(level);
  const next = xpForLevel(level + 1);
  const span = Math.max(1, next - current);
  return {
    level,
    current,
    next,
    earnedInLevel: Math.max(0, xp - current),
    needed: Math.max(0, next - xp),
    percent: Math.min(100, Math.round(((xp - current) / span) * 100)),
  };
}
