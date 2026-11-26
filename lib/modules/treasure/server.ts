import "server-only";
import { getAdminClient } from "@/lib/supabase/server";
import { DAILY_BASE_COINS, DAILY_BASE_XP, progressToNext } from "./levels";

export interface TreasureStatus {
  xp: number;
  coins: number;
  streakDays: number;
  articlesRead: number;
  level: number;
  progress: ReturnType<typeof progressToNext>;
  todayClaimed: boolean;
  nextReward: { xp: number; coins: number };
}

export type XpReason = "article" | "quiz" | "challenge" | "game" | "achievement";

/** Server-only: never expose a public endpoint that accepts arbitrary XP. */
export async function awardXp(
  userId: string,
  amount: number,
  reason: XpReason,
  sourceId?: string
): Promise<number> {
  const { data, error } = await getAdminClient().rpc("award_xp", {
    p_user: userId,
    p_amount: amount,
    p_reason: reason,
    p_source_id: sourceId ?? null,
  });
  if (error) throw new Error(error.message || "XP award failed");
  return Number(data);
}

export async function claimDaily(userId: string): Promise<Record<string, unknown>> {
  const { data, error } = await getAdminClient().rpc("claim_daily_reward", {
    p_user: userId,
  });
  if (error) throw new Error(error.message || "Daily claim failed");
  return (data ?? {}) as Record<string, unknown>;
}

export async function getTreasureStatus(userId: string): Promise<TreasureStatus> {
  const db = getAdminClient();
  const today = new Date().toISOString().slice(0, 10);

  const [profileResult, claimResult] = await Promise.all([
    db
      .from("profiles")
      .select("xp, coins, streak_days, articles_read")
      .eq("id", userId)
      .maybeSingle(),
    db
      .from("daily_claims")
      .select("claim_date")
      .eq("user_id", userId)
      .eq("claim_date", today)
      .maybeSingle(),
  ]);

  if (profileResult.error || !profileResult.data) {
    throw new Error(profileResult.error?.message || "Profile not found");
  }

  const xp = Number(profileResult.data.xp ?? 0);
  const streakDays = Number(profileResult.data.streak_days ?? 0);
  const bonus = Math.min(streakDays + 1, 30);

  return {
    xp,
    coins: Number(profileResult.data.coins ?? 0),
    streakDays,
    articlesRead: Number(profileResult.data.articles_read ?? 0),
    level: progressToNext(xp).level,
    progress: progressToNext(xp),
    todayClaimed: Boolean(claimResult.data),
    nextReward: {
      xp: DAILY_BASE_XP + bonus,
      coins: DAILY_BASE_COINS,
    },
  };
}
