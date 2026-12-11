import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  SEED_CATEGORIES,
  SEED_DAILY_CHALLENGES,
  SEED_LESSONS,
  SEED_LESSON_CONTENT,
  SEED_LEVELS,
  SEED_QUIZ_QUESTIONS,
  SEED_VOCABULARY,
} from '../data/seedData';
import type {
  Category,
  CategorySlug,
  DailyChallenge,
  LearningLevel,
  Lesson,
  LessonContentSection,
  LevelCode,
  QuizAttempt,
  QuizAttemptAnswerDetail,
  QuizQuestion,
  SavedLesson,
  SavedVocabulary,
  UserProgress,
  VocabularyItem,
} from '../types/database';

// Public Curriculum Reads
export async function fetchLevels(): Promise<LearningLevel[]> {
  if (!isSupabaseConfigured || !supabase) return SEED_LEVELS;
  const { data, error } = await supabase
    .from('learning_levels')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error || !data || data.length === 0) return SEED_LEVELS;
  return data as LearningLevel[];
}

export async function fetchCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured || !supabase) return SEED_CATEGORIES;
  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error || !data || data.length === 0) return SEED_CATEGORIES;
  return data as Category[];
}

export async function fetchLessons(filters?: {
  category?: CategorySlug | 'all';
  level?: LevelCode | 'all';
  search?: string;
  includeUnpublished?: boolean;
}): Promise<Lesson[]> {
  let rows: Lesson[] = [];
  if (!isSupabaseConfigured || !supabase) {
    rows = SEED_LESSONS;
  } else {
    let query = supabase
      .from('lessons')
      .select('*')
      .order('sort_order', { ascending: true });

    if (!filters?.includeUnpublished) {
      query = query.eq('is_published', true);
    }

    const { data, error } = await query;
    rows = error || !data ? SEED_LESSONS : (data as Lesson[]);
  }

  return rows.filter((lesson) => {
    if (!filters?.includeUnpublished && !lesson.is_published) return false;
    if (filters?.category && filters.category !== 'all' && lesson.category_slug !== filters.category) {
      return false;
    }
    if (filters?.level && filters.level !== 'all' && lesson.level_code !== filters.level) {
      return false;
    }
    if (filters?.search && filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      return (
        lesson.title.toLowerCase().includes(q) ||
        lesson.summary.toLowerCase().includes(q) ||
        lesson.category_slug.toLowerCase().includes(q) ||
        lesson.level_code.toLowerCase().includes(q)
      );
    }
    return true;
  });
}

export async function fetchLessonDetail(slug: string): Promise<{
  lesson: Lesson | null;
  sections: LessonContentSection[];
  questions: QuizQuestion[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    const lesson = SEED_LESSONS.find((l) => l.slug === slug) ?? null;
    if (!lesson) return { lesson: null, sections: [], questions: [] };
    return {
      lesson,
      sections: SEED_LESSON_CONTENT.filter((s) => s.lesson_id === lesson.id).sort(
        (a, b) => a.section_order - b.section_order
      ),
      questions: SEED_QUIZ_QUESTIONS.filter((q) => q.lesson_id === lesson.id),
    };
  }

  const { data: lessonData, error: lessonErr } = await supabase
    .from('lessons')
    .select('*')
    .eq('slug', slug)
    .maybeSingle();

  if (lessonErr || !lessonData) {
    return { lesson: null, sections: [], questions: [] };
  }

  const lesson = lessonData as Lesson;

  const [{ data: secData }, { data: qData }] = await Promise.all([
    supabase
      .from('lesson_content')
      .select('*')
      .eq('lesson_id', lesson.id)
      .order('section_order', { ascending: true }),
    supabase
      .from('quiz_questions')
      .select('*')
      .eq('lesson_id', lesson.id)
      .eq('is_published', true),
  ]);

  return {
    lesson,
    sections: (secData as LessonContentSection[]) ?? [],
    questions: (qData as QuizQuestion[]) ?? [],
  };
}

export async function fetchVocabulary(filters?: {
  search?: string;
  category?: string;
  level?: LevelCode | 'all';
  includeUnpublished?: boolean;
}): Promise<VocabularyItem[]> {
  let rows: VocabularyItem[] = [];
  if (!isSupabaseConfigured || !supabase) {
    rows = SEED_VOCABULARY;
  } else {
    let query = supabase.from('vocabulary').select('*').order('word', { ascending: true });
    if (!filters?.includeUnpublished) {
      query = query.eq('is_published', true);
    }
    const { data, error } = await query;
    rows = error || !data ? SEED_VOCABULARY : (data as VocabularyItem[]);
  }

  return rows.filter((item) => {
    if (!filters?.includeUnpublished && !item.is_published) return false;
    if (filters?.category && filters.category !== 'all' && item.category !== filters.category) {
      return false;
    }
    if (filters?.level && filters.level !== 'all' && item.level_code !== filters.level) {
      return false;
    }
    if (filters?.search && filters.search.trim()) {
      const q = filters.search.trim().toLowerCase();
      return (
        item.word.toLowerCase().includes(q) ||
        item.meaning.toLowerCase().includes(q) ||
        item.simple_definition.toLowerCase().includes(q) ||
        item.synonyms.some((s) => s.toLowerCase().includes(q))
      );
    }
    return true;
  });
}

export async function fetchQuizQuestions(filters?: {
  category?: CategorySlug | 'all';
  level?: LevelCode | 'all';
  questionType?: string;
  includeUnpublished?: boolean;
}): Promise<QuizQuestion[]> {
  let rows: QuizQuestion[] = [];
  if (!isSupabaseConfigured || !supabase) {
    rows = SEED_QUIZ_QUESTIONS;
  } else {
    let query = supabase.from('quiz_questions').select('*').order('created_at', { ascending: true });
    if (!filters?.includeUnpublished) {
      query = query.eq('is_published', true);
    }
    const { data, error } = await query;
    rows = error || !data ? SEED_QUIZ_QUESTIONS : (data as QuizQuestion[]);
  }

  return rows.filter((q) => {
    if (!filters?.includeUnpublished && !q.is_published) return false;
    if (filters?.category && filters.category !== 'all' && q.category_slug !== filters.category) {
      return false;
    }
    if (filters?.level && filters.level !== 'all' && q.level_code !== filters.level) {
      return false;
    }
    if (filters?.questionType && filters.questionType !== 'all' && q.question_type !== filters.questionType) {
      return false;
    }
    return true;
  });
}

export async function fetchDailyLearning(): Promise<{
  challenge: DailyChallenge;
  dailyWord: VocabularyItem;
  miniQuiz: QuizQuestion[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    const challenge = SEED_DAILY_CHALLENGES[0];
    const dailyWord = SEED_VOCABULARY.find((v) => v.id === challenge.word_id) ?? SEED_VOCABULARY[0];
    const miniQuiz = SEED_QUIZ_QUESTIONS.filter((q) =>
      challenge.mini_quiz_question_ids.includes(q.id)
    );
    return { challenge, dailyWord, miniQuiz };
  }

  const { data: challengeData } = await supabase
    .from('daily_challenges')
    .select('*')
    .eq('is_published', true)
    .order('challenge_date', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!challengeData) {
    const challenge = SEED_DAILY_CHALLENGES[0];
    const dailyWord = SEED_VOCABULARY[0];
    const miniQuiz = SEED_QUIZ_QUESTIONS.slice(0, 3);
    return { challenge, dailyWord, miniQuiz };
  }

  const challenge = challengeData as DailyChallenge;
  let dailyWord = SEED_VOCABULARY[0];
  if (challenge.word_id) {
    const { data: wordData } = await supabase
      .from('vocabulary')
      .select('*')
      .eq('id', challenge.word_id)
      .maybeSingle();
    if (wordData) dailyWord = wordData as VocabularyItem;
  }

  let miniQuiz: QuizQuestion[] = [];
  if (challenge.mini_quiz_question_ids?.length) {
    const { data: qData } = await supabase
      .from('quiz_questions')
      .select('*')
      .in('id', challenge.mini_quiz_question_ids);
    if (qData) miniQuiz = qData as QuizQuestion[];
  }

  return { challenge, dailyWord, miniQuiz };
}

// Authenticated Learner Actions
export async function fetchUserDashboardData(userId: string): Promise<{
  progress: UserProgress[];
  savedLessons: SavedLesson[];
  savedVocabulary: SavedVocabulary[];
  quizAttempts: QuizAttempt[];
}> {
  if (!isSupabaseConfigured || !supabase) {
    return { progress: [], savedLessons: [], savedVocabulary: [], quizAttempts: [] };
  }

  const [progRes, savedLesRes, savedVocRes, attemptsRes] = await Promise.all([
    supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .order('last_accessed_at', { ascending: false }),
    supabase.from('saved_lessons').select('*').eq('user_id', userId),
    supabase.from('saved_vocabulary').select('*').eq('user_id', userId),
    supabase
      .from('quiz_attempts')
      .select('*')
      .eq('user_id', userId)
      .order('completed_at', { ascending: false }),
  ]);

  return {
    progress: (progRes.data as UserProgress[]) ?? [],
    savedLessons: (savedLesRes.data as SavedLesson[]) ?? [],
    savedVocabulary: (savedVocRes.data as SavedVocabulary[]) ?? [],
    quizAttempts: (attemptsRes.data as QuizAttempt[]) ?? [],
  };
}

export async function markLessonProgress(
  userId: string,
  lessonId: string,
  status: 'in_progress' | 'completed'
): Promise<{ error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: 'Connect Supabase to save progress.' };
  }

  const now = new Date().toISOString();
  const { error } = await supabase.from('user_progress').upsert(
    {
      user_id: userId,
      lesson_id: lessonId,
      status,
      progress_percent: status === 'completed' ? 100 : 50,
      completed_at: status === 'completed' ? now : null,
      last_accessed_at: now,
    },
    { onConflict: 'user_id,lesson_id' }
  );

  if (error) return { error: error.message };
  if (status === 'completed') {
    await supabase.rpc('record_learning_activity');
  }
  return { error: null };
}

export async function toggleSavedLesson(
  userId: string,
  lessonId: string,
  currentlySaved: boolean
): Promise<{ saved: boolean; error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { saved: currentlySaved, error: 'Connect Supabase to bookmark lessons.' };
  }

  if (currentlySaved) {
    const { error } = await supabase
      .from('saved_lessons')
      .delete()
      .eq('user_id', userId)
      .eq('lesson_id', lessonId);
    return { saved: error ? true : false, error: error?.message ?? null };
  }

  const { error } = await supabase
    .from('saved_lessons')
    .insert({ user_id: userId, lesson_id: lessonId });
  return { saved: error ? false : true, error: error?.message ?? null };
}

export async function toggleSavedVocabulary(
  userId: string,
  vocabularyId: string,
  currentlySaved: boolean
): Promise<{ saved: boolean; error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { saved: currentlySaved, error: 'Connect Supabase to save vocabulary.' };
  }

  if (currentlySaved) {
    const { error } = await supabase
      .from('saved_vocabulary')
      .delete()
      .eq('user_id', userId)
      .eq('vocabulary_id', vocabularyId);
    return { saved: error ? true : false, error: error?.message ?? null };
  }

  const { error } = await supabase
    .from('saved_vocabulary')
    .insert({ user_id: userId, vocabulary_id: vocabularyId });
  return { saved: error ? false : true, error: error?.message ?? null };
}

export async function saveQuizAttempt(input: {
  userId: string;
  quizTitle: string;
  categorySlug: CategorySlug | null;
  levelCode: LevelCode | null;
  lessonId: string | null;
  totalQuestions: number;
  correctCount: number;
  scorePercentage: number;
  answersDetail: QuizAttemptAnswerDetail[];
}): Promise<{ error: string | null }> {
  if (!isSupabaseConfigured || !supabase) {
    return { error: null };
  }

  const { error } = await supabase.from('quiz_attempts').insert({
    user_id: input.userId,
    quiz_title: input.quizTitle,
    category_slug: input.categorySlug,
    level_code: input.levelCode,
    lesson_id: input.lessonId,
    total_questions: input.totalQuestions,
    correct_count: input.correctCount,
    score_percentage: input.scorePercentage,
    answers_detail: input.answersDetail,
  });

  if (!error) {
    await supabase.rpc('record_learning_activity');
  }
  return { error: error?.message ?? null };
}

// ================= ADMIN CRUD OPERATIONS =================
export async function adminUpsertLesson(
  lesson: Partial<Lesson> & {
    title: string;
    slug: string;
    summary: string;
    level_code: LevelCode;
    category_slug: CategorySlug;
  },
  initialSection?: { heading: string; body_markdown: string }
): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };

  const difficultyMap: Record<LevelCode, Lesson['difficulty']> = {
    A1: 'Beginner',
    A2: 'Elementary',
    B1: 'Intermediate',
    B2: 'Upper Intermediate',
    C1: 'Advanced',
    C2: 'Proficient',
  };

  const payload = {
    ...(lesson.id ? { id: lesson.id } : {}),
    slug: lesson.slug,
    title: lesson.title,
    summary: lesson.summary,
    level_code: lesson.level_code,
    category_slug: lesson.category_slug,
    difficulty: lesson.difficulty ?? difficultyMap[lesson.level_code],
    estimated_minutes: lesson.estimated_minutes ?? 10,
    is_featured: lesson.is_featured ?? false,
    is_published: lesson.is_published ?? true,
    sort_order: lesson.sort_order ?? 99,
  };

  const { data, error } = await supabase
    .from('lessons')
    .upsert(payload, { onConflict: 'slug' })
    .select('id')
    .single();

  if (error) return { error: error.message };

  if (initialSection && data?.id && !lesson.id) {
    await supabase.from('lesson_content').insert({
      lesson_id: data.id,
      section_order: 1,
      section_type: 'explanation',
      heading: initialSection.heading,
      body_markdown: initialSection.body_markdown,
      structured_data: {},
    });
  }

  return { error: null };
}

export async function adminDeleteLesson(lessonId: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('lessons').delete().eq('id', lessonId);
  return { error: error?.message ?? null };
}

export async function adminToggleLessonPublished(
  lessonId: string,
  isPublished: boolean
): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase
    .from('lessons')
    .update({ is_published: isPublished })
    .eq('id', lessonId);
  return { error: error?.message ?? null };
}

export async function adminUpsertVocabulary(
  item: Omit<VocabularyItem, 'id' | 'daily_date' | 'is_daily_word'> & { id?: string }
): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('vocabulary').upsert(
    {
      ...(item.id ? { id: item.id } : {}),
      word: item.word,
      pronunciation: item.pronunciation,
      part_of_speech: item.part_of_speech,
      meaning: item.meaning,
      simple_definition: item.simple_definition,
      synonyms: item.synonyms,
      antonyms: item.antonyms,
      example_sentences: item.example_sentences,
      common_usage: item.common_usage,
      category: item.category,
      level_code: item.level_code,
      is_published: item.is_published,
    },
    { onConflict: 'id' }
  );
  return { error: error?.message ?? null };
}

export async function adminDeleteVocabulary(id: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('vocabulary').delete().eq('id', id);
  return { error: error?.message ?? null };
}

export async function adminCreateQuestion(
  q: Omit<QuizQuestion, 'id'>
): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('quiz_questions').insert(q);
  return { error: error?.message ?? null };
}

export async function adminDeleteQuestion(id: string): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('quiz_questions').delete().eq('id', id);
  return { error: error?.message ?? null };
}

export async function adminUpdateLevel(
  id: string,
  updates: Pick<LearningLevel, 'name' | 'description' | 'target_audience'>
): Promise<{ error: string | null }> {
  if (!supabase) return { error: 'Supabase is not configured.' };
  const { error } = await supabase.from('learning_levels').update(updates).eq('id', id);
  return { error: error?.message ?? null };
}
