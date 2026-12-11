export type LevelCode = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export type CategorySlug =
  | 'grammar'
  | 'vocabulary'
  | 'speaking'
  | 'reading'
  | 'writing'
  | 'listening';

export type DifficultyLabel =
  | 'Beginner'
  | 'Elementary'
  | 'Intermediate'
  | 'Upper Intermediate'
  | 'Advanced'
  | 'Proficient';

export type SectionType =
  | 'explanation'
  | 'rules'
  | 'examples'
  | 'mistakes'
  | 'dialogue'
  | 'passage'
  | 'writing_guide'
  | 'audio_script'
  | 'tips';

export type QuestionType =
  | 'multiple_choice'
  | 'fill_blank'
  | 'matching'
  | 'sentence_correction'
  | 'error_identification'
  | 'reading_comprehension'
  | 'vocabulary_test'
  | 'grammar_test';

export interface Profile {
  id: string;
  full_name: string;
  display_name: string;
  current_level: LevelCode;
  learning_goal: string;
  avatar_url: string | null;
  role: 'learner' | 'admin';
  streak_count: number;
  last_activity_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface LearningLevel {
  id: string;
  code: LevelCode;
  name: string;
  description: string;
  target_audience: string;
  sort_order: number;
}

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description: string;
  icon_name: string;
  sort_order: number;
}

export interface Lesson {
  id: string;
  slug: string;
  title: string;
  summary: string;
  level_code: LevelCode;
  category_slug: CategorySlug;
  difficulty: DifficultyLabel;
  estimated_minutes: number;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface LessonContentSection {
  id: string;
  lesson_id: string;
  section_order: number;
  section_type: SectionType;
  heading: string;
  body_markdown: string;
  structured_data: Record<string, unknown>;
}

export interface VocabularyItem {
  id: string;
  word: string;
  pronunciation: string;
  part_of_speech: string;
  meaning: string;
  simple_definition: string;
  synonyms: string[];
  antonyms: string[];
  example_sentences: string[];
  common_usage: string;
  category: string;
  level_code: LevelCode;
  is_daily_word: boolean;
  daily_date: string | null;
  is_published: boolean;
}

export interface MatchingPair {
  left: string;
  right: string;
}

export interface QuizQuestion {
  id: string;
  lesson_id: string | null;
  category_slug: CategorySlug;
  level_code: LevelCode;
  question_type: QuestionType;
  prompt: string;
  passage_or_context: string | null;
  options: string[] | MatchingPair[];
  correct_answer: string | Record<string, string>;
  explanation: string;
  difficulty: DifficultyLabel;
  is_published: boolean;
}

export interface QuizAttemptAnswerDetail {
  question_id: string;
  prompt: string;
  user_answer: string | Record<string, string>;
  correct_answer: string | Record<string, string>;
  is_correct: boolean;
  explanation: string;
}

export interface QuizAttempt {
  id: string;
  user_id: string;
  quiz_title: string;
  category_slug: CategorySlug | null;
  level_code: LevelCode | null;
  lesson_id: string | null;
  total_questions: number;
  correct_count: number;
  score_percentage: number;
  answers_detail: QuizAttemptAnswerDetail[];
  completed_at: string;
}

export interface UserProgress {
  id: string;
  user_id: string;
  lesson_id: string;
  status: 'in_progress' | 'completed';
  progress_percent: number;
  completed_at: string | null;
  last_accessed_at: string;
}

export interface SavedLesson {
  id: string;
  user_id: string;
  lesson_id: string;
  created_at: string;
}

export interface SavedVocabulary {
  id: string;
  user_id: string;
  vocabulary_id: string;
  personal_note: string | null;
  created_at: string;
}

export interface DailyChallenge {
  id: string;
  challenge_date: string;
  word_id: string | null;
  sentence_of_the_day: string;
  sentence_meaning: string;
  grammar_tip_title: string;
  grammar_tip_body: string;
  daily_challenge_prompt: string;
  daily_challenge_answer: string;
  mini_quiz_question_ids: string[];
  is_published: boolean;
}
