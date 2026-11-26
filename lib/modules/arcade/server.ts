import "server-only";
import { getGame } from "./games";
import { getAdminClient } from "@/lib/supabase/server";

/** Server-authoritative session: validates the game and caps daily XP. */
export async function recordGameSession(
  userId: string,
  slug: string,
  score: number,
  requestedXp: number
): Promise<{ xpAwarded: number; dailyCap: number } | null> {
  if (!getGame(slug)) return null;

  const { data, error } = await getAdminClient().rpc("record_game_session", {
    p_user: userId,
    p_game_slug: slug,
    p_score: Math.max(0, Math.min(1_000_000, Math.floor(score))),
    p_xp: Math.max(0, Math.min(100, Math.floor(requestedXp))),
  });

  if (error) throw new Error(error.message || "Game session failed");

  const result = data as { xpAwarded?: number; dailyCap?: number } | null;
  return {
    xpAwarded: Number(result?.xpAwarded ?? 0),
    dailyCap: Number(result?.dailyCap ?? 0),
  };
}
