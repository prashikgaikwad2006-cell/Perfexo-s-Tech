import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { evaluateUserAchievements, getAchievementsForUser } from "@/lib/modules/achievements/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const newlyUnlocked = await evaluateUserAchievements(user.id);
    const achievements = await getAchievementsForUser(user.id);
    return NextResponse.json({ achievements, newlyUnlocked });
  } catch {
    return NextResponse.json({ error: "Achievement service unavailable." }, { status: 503 });
  }
}
