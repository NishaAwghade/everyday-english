import { describe, expect, it } from 'vitest';
import {
  SEED_CATEGORIES,
  SEED_DAILY_CHALLENGES,
  SEED_LESSONS,
  SEED_LESSON_CONTENT,
  SEED_LEVELS,
  SEED_QUIZ_QUESTIONS,
  SEED_VOCABULARY,
} from '../data/seedData';
import { evaluateQuestionAnswer, scoreQuizSubmission } from '../utils/quizScoring';
import type { QuestionType } from '../types/database';

describe('Curriculum Integrity', () => {
  it('includes all 6 CEFR levels A1 through C2', () => {
    expect(SEED_LEVELS.map((l) => l.code)).toEqual(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
  });

  it('includes all 6 learning categories', () => {
    expect(SEED_CATEGORIES.map((c) => c.slug)).toEqual([
      'vocabulary',
      'grammar',
      'speaking',
      'reading',
      'writing',
      'listening',
    ]);
  });

  it('includes all 19 grammar lessons with explanation, rules, examples, mistakes, and practice questions', () => {
    const grammarLessons = SEED_LESSONS.filter((l) => l.category_slug === 'grammar');
    expect(grammarLessons).toHaveLength(19);

    for (const lesson of grammarLessons) {
      const secs = SEED_LESSON_CONTENT.filter((s) => s.lesson_id === lesson.id);
      const types = new Set(secs.map((s) => s.section_type));
      expect(types.has('explanation')).toBe(true);
      expect(types.has('rules')).toBe(true);
      expect(types.has('examples')).toBe(true);
      expect(types.has('mistakes')).toBe(true);

      const questions = SEED_QUIZ_QUESTIONS.filter((q) => q.lesson_id === lesson.id);
      expect(questions.length).toBeGreaterThanOrEqual(1);
    }
  });

  it('covers speaking (10), reading (4+), writing (9), and listening (3+) lessons', () => {
    expect(SEED_LESSONS.filter((l) => l.category_slug === 'speaking')).toHaveLength(10);
    expect(SEED_LESSONS.filter((l) => l.category_slug === 'reading').length).toBeGreaterThanOrEqual(4);
    expect(SEED_LESSONS.filter((l) => l.category_slug === 'writing')).toHaveLength(9);
    expect(SEED_LESSONS.filter((l) => l.category_slug === 'listening').length).toBeGreaterThanOrEqual(3);
  });

  it('supports all 8 quiz question types in the question bank', () => {
    const requiredTypes: QuestionType[] = [
      'multiple_choice',
      'fill_blank',
      'matching',
      'sentence_correction',
      'error_identification',
      'reading_comprehension',
      'vocabulary_test',
      'grammar_test',
    ];
    const present = new Set(SEED_QUIZ_QUESTIONS.map((q) => q.question_type));
    for (const qt of requiredTypes) {
      expect(present.has(qt)).toBe(true);
    }
  });

  it('has valid daily challenges linked to vocabulary and mini quiz questions', () => {
    const daily = SEED_DAILY_CHALLENGES[0];
    expect(SEED_VOCABULARY.some((v) => v.id === daily.word_id)).toBe(true);
    for (const qId of daily.mini_quiz_question_ids) {
      expect(SEED_QUIZ_QUESTIONS.some((q) => q.id === qId)).toBe(true);
    }
  });
});

describe('Quiz Scoring Engine', () => {
  it('evaluates multiple choice and normalized sentence correction answers', () => {
    const mc = SEED_QUIZ_QUESTIONS.find((q) => q.question_type === 'multiple_choice')!;
    expect(evaluateQuestionAnswer(mc, String(mc.correct_answer))).toBe(true);
    expect(evaluateQuestionAnswer(mc, 'wrong-option')).toBe(false);

    const sc = SEED_QUIZ_QUESTIONS.find((q) => q.question_type === 'sentence_correction')!;
    const expectedWithoutPeriod = String(sc.correct_answer).replace(/\.$/, '').toLowerCase();
    expect(evaluateQuestionAnswer(sc, `  ${expectedWithoutPeriod}  `)).toBe(true);
  });

  it('evaluates matching questions and computes exact score percentage', () => {
    const matchQ = SEED_QUIZ_QUESTIONS.find((q) => q.question_type === 'matching')!;
    const mcQ = SEED_QUIZ_QUESTIONS.find((q) => q.question_type === 'multiple_choice')!;

    const summary = scoreQuizSubmission([matchQ, mcQ], {
      [matchQ.id]: matchQ.correct_answer as Record<string, string>,
      [mcQ.id]: 'incorrect',
    });

    expect(summary.totalQuestions).toBe(2);
    expect(summary.correctCount).toBe(1);
    expect(summary.scorePercentage).toBe(50);
  });
});
