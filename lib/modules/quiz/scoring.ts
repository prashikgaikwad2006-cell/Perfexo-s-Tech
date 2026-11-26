import type { GradedQuestion, QuizResult } from "./types";

/** Pure scoring. Runs only on the server; correct answers never reach the client. */
export function scoreAttempt(
  questions: GradedQuestion[],
  answers: Record<string, string>
): { score: number; total: number; correctIds: string[] } {
  let score = 0;
  const correctIds: string[] = [];

  for (const question of questions) {
    if (answers[question.id] === question.correctChoiceId) {
      score += 1;
      correctIds.push(question.id);
    }
  }

  return { score, total: questions.length, correctIds };
}

/** 60% threshold; partial XP above it. Prevents guessing from farming full rewards. */
export function xpForScore(score: number, total: number, xpReward: number): number {
  if (total <= 0 || score < Math.ceil(total * 0.6)) return 0;
  return Math.max(0, Math.min(xpReward, Math.round((xpReward * score) / total)));
}

export function summarize(
  graded: { score: number; total: number; correctIds: string[] },
  xpReward: number
): QuizResult {
  return {
    ...graded,
    xpAwarded: xpForScore(graded.score, graded.total, xpReward),
  };
}
