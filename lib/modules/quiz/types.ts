export interface QuizChoice {
  id: string;
  text: string;
}

/** Safe for the browser: correct answers are never included. */
export interface QuizQuestionView {
  id: string;
  position: number;
  prompt: string;
  choices: QuizChoice[];
}

/** Server-only shape used for validation. */
export interface GradedQuestion {
  id: string;
  correctChoiceId: string;
}

export interface QuizDefinition {
  slug: string;
  title: string;
  technologySlug: string | null;
  domainId: string | null;
  difficulty: string;
  xpReward: number;
  questions: QuizQuestionView[];
}

export interface QuizResult {
  score: number;
  total: number;
  xpAwarded: number;
  correctIds: string[];
  attemptId?: string;
}
