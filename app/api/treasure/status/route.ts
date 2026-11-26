import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth/session";
import { getTreasureStatus } from "@/lib/modules/treasure/server";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const user = await getServerUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }
    return NextResponse.json({ status: await getTreasureStatus(user.id) });
  } catch {
    return NextResponse.json({ error: "Treasure service unavailable." }, { status: 503 });
  }
}
