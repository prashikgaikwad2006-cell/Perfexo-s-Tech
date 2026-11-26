import { NextResponse } from "next/server";
import { hasPublicSupabaseConfig } from "@/lib/env/server";
import { getAnonClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const ALLOWED = new Set([
  "android", "web", "ai", "games", "open-source", "tools", "templates", "source-code",
]);

export async function GET(request: Request) {
  if (!hasPublicSupabaseConfig()) {
    return NextResponse.json({ projects: [] });
  }

  try {
    const category = new URL(request.url).searchParams.get("category");
    let query = getAnonClient()
      .from("lab_projects")
      .select("slug, category, title, description, screenshot_urls, demo_url, github_url, download_url, price_cents")
      .eq("is_public", true)
      .order("created_at", { ascending: false });

    if (category && ALLOWED.has(category)) query = query.eq("category", category);

    const { data, error } = await query;
    if (error) throw new Error(error.message);
    return NextResponse.json({ projects: data ?? [] });
  } catch {
    return NextResponse.json({ projects: [] });
  }
}
