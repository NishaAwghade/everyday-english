import { SEED_CATEGORIES, SEED_LEVELS } from './levelsAndCategories';
import { GRAMMAR_CONTENT, GRAMMAR_LESSONS } from './grammarLessons';
import { SKILLS_CONTENT, SKILLS_LESSONS } from './skillsLessons';
import { SEED_VOCABULARY } from './vocabularyData';
import { SEED_QUIZ_QUESTIONS } from './quizData';
import { SEED_DAILY_CHALLENGES } from './dailyData';

export const SEED_LESSONS = [...GRAMMAR_LESSONS, ...SKILLS_LESSONS];
export const SEED_LESSON_CONTENT = [...GRAMMAR_CONTENT, ...SKILLS_CONTENT];

export {
  SEED_LEVELS,
  SEED_CATEGORIES,
  SEED_VOCABULARY,
  SEED_QUIZ_QUESTIONS,
  SEED_DAILY_CHALLENGES,
};
