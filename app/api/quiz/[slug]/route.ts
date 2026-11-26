import { NextResponse } from "next/server";
import { getQuizBySlug } from "@/lib/modules/quiz/server";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: { slug: string } }
) {
  try {
    const quiz = await getQuizBySlug(params.slug);
    if (!quiz) {
      return NextResponse.json({ error: "Quiz not found." }, { status: 404 });
    }
    // No correct_choice_id is ever included in this response.
    return NextResponse.json({ quiz });
  } catch {
    return NextResponse.json({ error: "Quiz service unavailable." }, { status: 503 });
  }
}
