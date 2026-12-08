import { NextResponse } from "next/server";
import { createServerAuthClient } from "@/lib/auth/session";

export async function POST() {
  try {
    const supabase = await createServerAuthClient();
    await supabase.auth.signOut();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Authentication is not configured." }, { status: 503 });
  }
}
