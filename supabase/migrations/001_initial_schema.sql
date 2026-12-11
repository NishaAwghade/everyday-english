-- Everyday English: Initial Relational PostgreSQL Schema
-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Profiles (extends auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  display_name text NOT NULL DEFAULT '',
  current_level text NOT NULL DEFAULT 'A1' CHECK (current_level IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  learning_goal text NOT NULL DEFAULT 'Everyday communication',
  avatar_url text,
  role text NOT NULL DEFAULT 'learner' CHECK (role IN ('learner', 'admin')),
  streak_count integer NOT NULL DEFAULT 0 CHECK (streak_count >= 0),
  last_activity_date date,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 2. Learning Levels (CEFR A1 - C2)
CREATE TABLE IF NOT EXISTS public.learning_levels (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL CHECK (code IN ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  name text NOT NULL,
  description text NOT NULL,
  target_audience text NOT NULL,
  sort_order integer NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 3. Categories
CREATE TABLE IF NOT EXISTS public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  name text NOT NULL,
  description text NOT NULL,
  icon_name text NOT NULL DEFAULT 'BookOpen',
  sort_order integer NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 4. Lessons
CREATE TABLE IF NOT EXISTS public.lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text UNIQUE NOT NULL,
  title text NOT NULL,
  summary text NOT NULL,
  level_code text NOT NULL REFERENCES public.learning_levels(code) ON UPDATE CASCADE,
  category_slug text NOT NULL REFERENCES public.categories(slug) ON UPDATE CASCADE,
  difficulty text NOT NULL CHECK (difficulty IN ('Beginner', 'Elementary', 'Intermediate', 'Upper Intermediate', 'Advanced', 'Proficient')),
  estimated_minutes integer NOT NULL DEFAULT 10 CHECK (estimated_minutes > 0),
  is_featured boolean NOT NULL DEFAULT false,
  is_published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  author_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 5. Lesson Content Sections
CREATE TABLE IF NOT EXISTS public.lesson_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  section_order integer NOT NULL DEFAULT 1,
  section_type text NOT NULL CHECK (
    section_type IN (
      'explanation',
      'rules',
      'examples',
      'mistakes',
      'dialogue',
      'passage',
      'writing_guide',
      'audio_script',
      'tips'
    )
  ),
  heading text NOT NULL,
  body_markdown text NOT NULL,
  structured_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 6. Vocabulary
CREATE TABLE IF NOT EXISTS public.vocabulary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  word text NOT NULL,
  pronunciation text NOT NULL,
  part_of_speech text NOT NULL,
  meaning text NOT NULL,
  simple_definition text NOT NULL,
  synonyms text[] NOT NULL DEFAULT '{}',
  antonyms text[] NOT NULL DEFAULT '{}',
  example_sentences text[] NOT NULL DEFAULT '{}',
  common_usage text NOT NULL,
  category text NOT NULL,
  level_code text NOT NULL REFERENCES public.learning_levels(code) ON UPDATE CASCADE,
  is_daily_word boolean NOT NULL DEFAULT false,
  daily_date date,
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 7. Quiz Questions
CREATE TABLE IF NOT EXISTS public.quiz_questions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id uuid REFERENCES public.lessons(id) ON DELETE SET NULL,
  category_slug text NOT NULL REFERENCES public.categories(slug) ON UPDATE CASCADE,
  level_code text NOT NULL REFERENCES public.learning_levels(code) ON UPDATE CASCADE,
  question_type text NOT NULL CHECK (
    question_type IN (
      'multiple_choice',
      'fill_blank',
      'matching',
      'sentence_correction',
      'error_identification',
      'reading_comprehension',
      'vocabulary_test',
      'grammar_test'
    )
  ),
  prompt text NOT NULL,
  passage_or_context text,
  options jsonb NOT NULL DEFAULT '[]'::jsonb,
  correct_answer jsonb NOT NULL,
  explanation text NOT NULL,
  difficulty text NOT NULL DEFAULT 'Beginner' CHECK (
    difficulty IN ('Beginner', 'Elementary', 'Intermediate', 'Upper Intermediate', 'Advanced', 'Proficient')
  ),
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- 8. Quiz Attempts
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  quiz_title text NOT NULL,
  category_slug text REFERENCES public.categories(slug) ON DELETE SET NULL,
  level_code text REFERENCES public.learning_levels(code) ON DELETE SET NULL,
  lesson_id uuid REFERENCES public.lessons(id) ON DELETE SET NULL,
  total_questions integer NOT NULL CHECK (total_questions > 0),
  correct_count integer NOT NULL CHECK (correct_count >= 0),
  score_percentage numeric(5,2) NOT NULL CHECK (score_percentage >= 0 AND score_percentage <= 100),
  answers_detail jsonb NOT NULL DEFAULT '[]'::jsonb,
  completed_at timestamptz NOT NULL DEFAULT now()
);

-- 9. User Progress
CREATE TABLE IF NOT EXISTS public.user_progress (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'completed')),
  progress_percent integer NOT NULL DEFAULT 0 CHECK (progress_percent >= 0 AND progress_percent <= 100),
  completed_at timestamptz,
  last_accessed_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, lesson_id)
);

-- 10. Saved Lessons
CREATE TABLE IF NOT EXISTS public.saved_lessons (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  lesson_id uuid NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, lesson_id)
);

-- 11. Saved Vocabulary
CREATE TABLE IF NOT EXISTS public.saved_vocabulary (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  vocabulary_id uuid NOT NULL REFERENCES public.vocabulary(id) ON DELETE CASCADE,
  personal_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, vocabulary_id)
);

-- 12. Daily Challenges
CREATE TABLE IF NOT EXISTS public.daily_challenges (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  challenge_date date UNIQUE NOT NULL,
  word_id uuid REFERENCES public.vocabulary(id) ON DELETE SET NULL,
  sentence_of_the_day text NOT NULL,
  sentence_meaning text NOT NULL,
  grammar_tip_title text NOT NULL,
  grammar_tip_body text NOT NULL,
  daily_challenge_prompt text NOT NULL,
  daily_challenge_answer text NOT NULL,
  mini_quiz_question_ids uuid[] NOT NULL DEFAULT '{}',
  is_published boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Indexes for fast queries and filtering
CREATE INDEX IF NOT EXISTS idx_lessons_category_level ON public.lessons (category_slug, level_code, is_published);
CREATE INDEX IF NOT EXISTS idx_lessons_featured ON public.lessons (is_featured, is_published);
CREATE INDEX IF NOT EXISTS idx_lesson_content_lesson ON public.lesson_content (lesson_id, section_order);
CREATE INDEX IF NOT EXISTS idx_vocabulary_word ON public.vocabulary (word);
CREATE INDEX IF NOT EXISTS idx_vocabulary_category_level ON public.vocabulary (category, level_code, is_published);
CREATE INDEX IF NOT EXISTS idx_quiz_questions_cat_level ON public.quiz_questions (category_slug, level_code, is_published);
CREATE INDEX IF NOT EXISTS idx_quiz_questions_lesson ON public.quiz_questions (lesson_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user ON public.quiz_attempts (user_id, completed_at DESC);
CREATE INDEX IF NOT EXISTS idx_user_progress_user ON public.user_progress (user_id, last_accessed_at DESC);
CREATE INDEX IF NOT EXISTS idx_saved_lessons_user ON public.saved_lessons (user_id);
CREATE INDEX IF NOT EXISTS idx_saved_vocabulary_user ON public.saved_vocabulary (user_id);
CREATE INDEX IF NOT EXISTS idx_daily_challenges_date ON public.daily_challenges (challenge_date DESC);
