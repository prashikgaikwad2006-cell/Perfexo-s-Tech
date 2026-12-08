import "server-only";
import { getAdminClient, getAnonClient } from "@/lib/supabase/server";
import { awardXp } from "@/lib/modules/treasure/server";
import { evaluateUserAchievements } from "@/lib/modules/achievements/server";
import { getCanonicalTechnology } from "@/lib/catalog";
import { generateQuizFromCatalog } from "./generator";
import { scoreAttempt, summarize } from "./scoring";
import type { QuizDefinition, QuizQuestionView, QuizResult } from "./types";

interface RawQuestion {
  id: string;
  position: number;
  prompt: string;
  choices: { id: string; text: string }[];
  correct_choice_id: string;
}

function toView(question: RawQuestion): QuizQuestionView {
  return {
    id: question.id,
    position: question.position,
    prompt: question.prompt,
    choices: Array.isArray(question.choices) ? question.choices : [],
  };
}

/** Public quiz definition — correct answers are stripped before returning. */
export async function getQuizBySlug(slug: string): Promise<QuizDefinition | null> {
  const generated = generateQuizFromCatalog(slug)?.definition ?? null;

  try {
    const anon = getAnonClient();
    const { data: quiz } = await anon
      .from("quizzes")
      .select("id, slug, title, technology_slug, domain_id, difficulty, xp_reward")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (!quiz) return generated;

    const { data: questionRows } = await anon
      .from("questions")
      .select("id, position, prompt, choices")
      .eq("quiz_id", quiz.id)
      .order("position", { ascending: true });

    return {
      slug: quiz.slug,
      title: quiz.title,
      technologySlug: quiz.technology_slug,
      domainId: quiz.domain_id,
      difficulty: quiz.difficulty,
      xpReward: quiz.xp_reward,
      questions: (questionRows ?? []).map((row) => toView(row as RawQuestion)),
    };
  } catch {
    return generated;
  }
}

/** Server-only: includes correct answers for validation. */
async function getGradedQuestions(slug: string) {
  const generated = generateQuizFromCatalog(slug);

  try {
    const db = getAdminClient();
    const { data: quiz } = await db
      .from("quizzes")
      .select("id, xp_reward, is_active")
      .eq("slug", slug)
      .eq("is_active", true)
      .maybeSingle();

    if (!quiz) {
      return generated
        ? {
            id: `generated:${slug}`,
            xpReward: generated.definition.xpReward,
            questions: generated.graded,
            generated: true,
          }
        : null;
    }

    const { data: rows } = await db
      .from("questions")
      .select("id, correct_choice_id")
      .eq("quiz_id", quiz.id);

    return {
      id: quiz.id as string,
      xpReward: Number(quiz.xp_reward ?? 0),
      questions: (rows ?? []).map((row) => ({
        id: row.id as string,
        correctChoiceId: row.correct_choice_id as string,
      })),
      generated: false,
    };
  } catch {
    return generated
      ? {
          id: `generated:${slug}`,
          xpReward: generated.definition.xpReward,
          questions: generated.graded,
          generated: true,
        }
      : null;
  }
}

export async function submitQuizAttempt(
  userId: string,
  slug: string,
  answers: Record<string, string>
): Promise<QuizResult | null> {
  const quiz = await getGradedQuestions(slug);
  if (!quiz || quiz.questions.length === 0) return null;

  const graded = scoreAttempt(quiz.questions, answers ?? {});
  const result = summarize(graded, quiz.xpReward);

  if (quiz.generated) {
    await getAdminClient().rpc("increment_quiz_completed", {
      p_user: userId,
      p_domain: getCanonicalTechnology(slug)?.domainId ?? null,
    });
    if (result.xpAwarded > 0) {
      await awardXp(userId, result.xpAwarded, "quiz", `generated:${slug}`);
    }
    await evaluateUserAchievements(userId);
    return result;
  }

  const { data, error } = await getAdminClient().rpc("complete_quiz_attempt", {
    p_user: userId,
    p_quiz: quiz.id,
    p_score: result.score,
    p_total: result.total,
    p_xp: result.xpAwarded,
  });
  if (error) throw new Error(error.message || "Quiz attempt failed");

  await evaluateUserAchievements(userId);
  return { ...result, attemptId: (data as { attemptId?: string })?.attemptId };
}

export interface DailyChallenge {
  slug: string;
  title: string;
  prompt: string;
  category: string;
  options: { id: string; text: string }[];
  xpReward: number;
  coinsReward: number;
  date: string;
}

export async function getDailyChallenge(): Promise<DailyChallenge | null> {
  const today = new Date().toISOString().slice(0, 10);
  const { data, error } = await getAnonClient()
    .from("challenges")
    .select("slug, title, prompt, category, options, xp_reward, coins_reward")
    .eq("available_on", today)
    .eq("is_active", true)
    .maybeSingle();

  if (error) throw new Error(error.message || "Unable to load today's challenge");
  if (!data) return null;

  return {
    slug: data.slug,
    title: data.title,
    prompt: data.prompt,
    category: data.category,
    options: Array.isArray(data.options) ? (data.options as { id: string; text: string }[]) : [],
    xpReward: Number(data.xp_reward ?? 0),
    coinsReward: Number(data.coins_reward ?? 0),
    date: today,
  };
}

export async function submitChallengeAnswer(
  userId: string,
  challengeSlug: string,
  answerId: string
): Promise<Record<string, unknown> | null> {
  const db = getAdminClient();
  const { data: challenge } = await db
    .from("challenges")
    .select("id, correct_answer, is_active")
    .eq("slug", challengeSlug)
    .eq("is_active", true)
    .maybeSingle();

  if (!challenge) return null;

  const correct = typeof answerId === "string" && answerId === challenge.correct_answer;
  const { data, error } = await db.rpc("complete_challenge", {
    p_user: userId,
    p_challenge: challenge.id,
    p_correct: correct,
  });
  if (error) throw new Error(error.message || "Challenge submission failed");

  return { ...(data as Record<string, unknown>), correct };
}
