import type { QuizAttemptAnswerDetail, QuizQuestion } from '../types/database';

export function normalizeTextAnswer(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/g, '');
}

export function evaluateQuestionAnswer(
  question: QuizQuestion,
  userAnswer: string | Record<string, string> | undefined
): boolean {
  if (!userAnswer) return false;

  if (question.question_type === 'matching') {
    const expected = question.correct_answer as Record<string, string>;
    if (typeof userAnswer !== 'object') return false;
    const keys = Object.keys(expected);
    if (keys.length === 0) return false;
    return keys.every((key) => userAnswer[key] === expected[key]);
  }

  const expectedStr = String(question.correct_answer);
  const actualStr = typeof userAnswer === 'string' ? userAnswer : '';

  if (question.question_type === 'sentence_correction') {
    return normalizeTextAnswer(actualStr) === normalizeTextAnswer(expectedStr);
  }

  return actualStr.trim() === expectedStr.trim();
}

export function scoreQuizSubmission(
  questions: QuizQuestion[],
  answers: Record<string, string | Record<string, string>>
): {
  totalQuestions: number;
  correctCount: number;
  scorePercentage: number;
  details: QuizAttemptAnswerDetail[];
} {
  const details: QuizAttemptAnswerDetail[] = questions.map((q) => {
    const userAnswer = answers[q.id] ?? '';
    const isCorrect = evaluateQuestionAnswer(q, userAnswer);
    return {
      question_id: q.id,
      prompt: q.prompt,
      user_answer: userAnswer,
      correct_answer: q.correct_answer,
      is_correct: isCorrect,
      explanation: q.explanation,
    };
  });

  const totalQuestions = questions.length;
  const correctCount = details.filter((d) => d.is_correct).length;
  const scorePercentage =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 10000) / 100;

  return {
    totalQuestions,
    correctCount,
    scorePercentage,
    details,
  };
}

export function shuffleQuestions<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
