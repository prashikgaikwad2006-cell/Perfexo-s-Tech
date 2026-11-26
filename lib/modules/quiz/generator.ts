import { getCanonicalTechnologies, getCanonicalTechnology } from "@/lib/catalog";
import type { GradedQuestion, QuizDefinition, QuizQuestionView } from "./types";

/**
 * Deterministic quizzes derived strictly from existing catalog metadata.
 * No invented facts: every correct answer comes from a real article field,
 * and distractors are real values from other articles. Used as a fallback
 * until editorially authored quizzes are seeded by an admin.
 */

function hash(value: string): number {
  let result = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    result ^= value.charCodeAt(i);
    result = Math.imul(result, 16777619);
  }
  return Math.abs(result);
}

function rotated<T>(items: T[], offset: number): T[] {
  if (items.length === 0) return items;
  const start = offset % items.length;
  return [...items.slice(start), ...items.slice(0, start)];
}

function makeQuestion(
  id: string,
  prompt: string,
  correct: string,
  pool: string[]
): { view: QuizQuestionView; graded: GradedQuestion } {
  const uniquePool = Array.from(new Set(pool.filter((item) => item && item !== correct)));
  const distractors = rotated(uniquePool, hash(id)).slice(0, 3);
  const labels = ["A", "B", "C", "D"];
  const choices = [correct, ...distractors].map((text, index) => ({
    id: labels[index].toLowerCase(),
    text,
  }));
  // Deterministic position of the correct answer within the choices.
  const correctIndex = hash(`${id}:correct`) % choices.length;
  const ordered = rotated(choices, correctIndex);
  const correctChoiceId = ordered.find((choice) => choice.text === correct)?.id ?? "a";

  return {
    view: { id, position: Number(id.replace(/\D/g, "")), prompt, choices: ordered },
    graded: { id, correctChoiceId },
  };
}

export function generateQuizFromCatalog(
  slug: string
): { definition: QuizDefinition; graded: GradedQuestion[] } | null {
  const tech = getCanonicalTechnology(slug);
  if (!tech) return null;

  const catalog = getCanonicalTechnologies();
  const domains = Array.from(new Set(catalog.map((item) => item.domainName)));
  const eras = Array.from(new Set(catalog.map((item) => item.era)));
  const statuses = Array.from(new Set(catalog.map((item) => item.status)));
  const difficulties = Array.from(new Set(catalog.map((item) => item.difficulty)));
  const peers = catalog
    .filter((item) => item.domainId === tech.domainId && item.slug !== tech.slug)
    .map((item) => item.title);

  const questions = [
    makeQuestion("q1", `Which domain does ${tech.title} belong to?`, tech.domainName, domains),
    makeQuestion("q2", `Which era is ${tech.title} associated with?`, tech.era, eras),
    makeQuestion("q3", `What difficulty level is assigned to ${tech.title}?`, tech.difficulty, [
      ...difficulties,
      "Foundational",
      "Intermediate",
      "Advanced",
    ]),
    makeQuestion("q4", `What is the research status of ${tech.title}?`, tech.status, statuses),
    ...(peers.length > 0
      ? [
          makeQuestion(
            "q5",
            `Which other technology shares the ${tech.domainName} domain?`,
            peers[0],
            [...peers, ...catalog.map((item) => item.title)]
          ),
        ]
      : []),
  ].filter((question) => question.view.choices.length >= 2);

  return {
    definition: {
      slug: tech.slug,
      title: `${tech.title} — Knowledge Check`,
      technologySlug: tech.slug,
      domainId: tech.domainId,
      difficulty: tech.difficulty,
      xpReward: 25,
      questions: questions.map((question) => question.view),
    },
    graded: questions.map((question) => question.graded),
  };
}
