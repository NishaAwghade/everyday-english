import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { buildSync } from 'esbuild';

const root = process.cwd();
const outFile = path.join(root, 'supabase', 'seed.sql');
const tempBundle = path.join(root, 'scripts', '.seed-bundle.mjs');

buildSync({
  entryPoints: [path.join(root, 'src', 'data', 'seedData.ts')],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: tempBundle,
});

const seed = await import('file://' + tempBundle.replace(/\\/g, '/'));
fs.unlinkSync(tempBundle);

function toUuid(input) {
  if (!input) return null;
  if (/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(input)) {
    return input;
  }
  const hash = crypto.createHash('sha256').update(`everyday-english:${input}`).digest('hex');
  return [
    hash.slice(0, 8),
    hash.slice(8, 12),
    '4' + hash.slice(13, 16),
    'a' + hash.slice(17, 20),
    hash.slice(20, 32),
  ].join('-');
}

function sqlStr(val) {
  if (val === null || val === undefined) return 'NULL';
  return "'" + String(val).replace(/'/g, "''") + "'";
}

function sqlTextArray(arr) {
  if (!arr || arr.length === 0) return "ARRAY[]::text[]";
  return `ARRAY[${arr.map(sqlStr).join(', ')}]::text[]`;
}

function sqlUuidArray(arr) {
  if (!arr || arr.length === 0) return "ARRAY[]::uuid[]";
  return `ARRAY[${arr.map((id) => sqlStr(toUuid(id))).join(', ')}]::uuid[]`;
}

function sqlJson(obj) {
  return sqlStr(JSON.stringify(obj)) + '::jsonb';
}

const lines = [];
lines.push('-- Everyday English: Complete Idempotent PostgreSQL Seed Data');
lines.push('-- Safe to run multiple times.');
lines.push('BEGIN;');
lines.push('');

lines.push('-- 1. Learning Levels');
for (const lvl of seed.SEED_LEVELS) {
  lines.push(
    `INSERT INTO public.learning_levels (id, code, name, description, target_audience, sort_order) VALUES (${sqlStr(
      toUuid(lvl.id)
    )}, ${sqlStr(lvl.code)}, ${sqlStr(lvl.name)}, ${sqlStr(lvl.description)}, ${sqlStr(
      lvl.target_audience
    )}, ${lvl.sort_order}) ON CONFLICT (code) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, target_audience = EXCLUDED.target_audience, sort_order = EXCLUDED.sort_order;`
  );
}
lines.push('');

lines.push('-- 2. Categories');
for (const cat of seed.SEED_CATEGORIES) {
  lines.push(
    `INSERT INTO public.categories (id, slug, name, description, icon_name, sort_order) VALUES (${sqlStr(
      toUuid(cat.id)
    )}, ${sqlStr(cat.slug)}, ${sqlStr(cat.name)}, ${sqlStr(cat.description)}, ${sqlStr(
      cat.icon_name
    )}, ${cat.sort_order}) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon_name = EXCLUDED.icon_name, sort_order = EXCLUDED.sort_order;`
  );
}
lines.push('');

lines.push('-- 3. Lessons');
for (const les of seed.SEED_LESSONS) {
  lines.push(
    `INSERT INTO public.lessons (id, slug, title, summary, level_code, category_slug, difficulty, estimated_minutes, is_featured, is_published, sort_order) VALUES (${sqlStr(
      toUuid(les.id)
    )}, ${sqlStr(les.slug)}, ${sqlStr(les.title)}, ${sqlStr(les.summary)}, ${sqlStr(
      les.level_code
    )}, ${sqlStr(les.category_slug)}, ${sqlStr(les.difficulty)}, ${les.estimated_minutes}, ${
      les.is_featured
    }, ${les.is_published}, ${les.sort_order}) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, level_code = EXCLUDED.level_code, category_slug = EXCLUDED.category_slug, difficulty = EXCLUDED.difficulty, estimated_minutes = EXCLUDED.estimated_minutes, is_featured = EXCLUDED.is_featured, is_published = EXCLUDED.is_published, sort_order = EXCLUDED.sort_order;`
  );
}
lines.push('');

lines.push('-- 4. Lesson Content Sections');
for (const sec of seed.SEED_LESSON_CONTENT) {
  lines.push(
    `INSERT INTO public.lesson_content (id, lesson_id, section_order, section_type, heading, body_markdown, structured_data) VALUES (${sqlStr(
      toUuid(sec.id)
    )}, ${sqlStr(toUuid(sec.lesson_id))}, ${sec.section_order}, ${sqlStr(sec.section_type)}, ${sqlStr(
      sec.heading
    )}, ${sqlStr(sec.body_markdown)}, ${sqlJson(
      sec.structured_data
    )}) ON CONFLICT (id) DO UPDATE SET heading = EXCLUDED.heading, body_markdown = EXCLUDED.body_markdown, structured_data = EXCLUDED.structured_data, section_order = EXCLUDED.section_order;`
  );
}
lines.push('');

lines.push('-- 5. Vocabulary');
for (const voc of seed.SEED_VOCABULARY) {
  lines.push(
    `INSERT INTO public.vocabulary (id, word, pronunciation, part_of_speech, meaning, simple_definition, synonyms, antonyms, example_sentences, common_usage, category, level_code, is_daily_word, daily_date, is_published) VALUES (${sqlStr(
      toUuid(voc.id)
    )}, ${sqlStr(voc.word)}, ${sqlStr(voc.pronunciation)}, ${sqlStr(voc.part_of_speech)}, ${sqlStr(
      voc.meaning
    )}, ${sqlStr(voc.simple_definition)}, ${sqlTextArray(voc.synonyms)}, ${sqlTextArray(
      voc.antonyms
    )}, ${sqlTextArray(voc.example_sentences)}, ${sqlStr(voc.common_usage)}, ${sqlStr(
      voc.category
    )}, ${sqlStr(voc.level_code)}, ${voc.is_daily_word}, ${sqlStr(
      voc.daily_date
    )}, ${voc.is_published}) ON CONFLICT (id) DO UPDATE SET word = EXCLUDED.word, pronunciation = EXCLUDED.pronunciation, part_of_speech = EXCLUDED.part_of_speech, meaning = EXCLUDED.meaning, simple_definition = EXCLUDED.simple_definition, synonyms = EXCLUDED.synonyms, antonyms = EXCLUDED.antonyms, example_sentences = EXCLUDED.example_sentences, common_usage = EXCLUDED.common_usage, category = EXCLUDED.category, level_code = EXCLUDED.level_code, is_daily_word = EXCLUDED.is_daily_word, daily_date = EXCLUDED.daily_date;`
  );
}
lines.push('');

lines.push('-- 6. Quiz Questions');
for (const qq of seed.SEED_QUIZ_QUESTIONS) {
  lines.push(
    `INSERT INTO public.quiz_questions (id, lesson_id, category_slug, level_code, question_type, prompt, passage_or_context, options, correct_answer, explanation, difficulty, is_published) VALUES (${sqlStr(
      toUuid(qq.id)
    )}, ${sqlStr(toUuid(qq.lesson_id))}, ${sqlStr(qq.category_slug)}, ${sqlStr(
      qq.level_code
    )}, ${sqlStr(qq.question_type)}, ${sqlStr(qq.prompt)}, ${sqlStr(
      qq.passage_or_context
    )}, ${sqlJson(qq.options)}, ${sqlJson(qq.correct_answer)}, ${sqlStr(
      qq.explanation
    )}, ${sqlStr(qq.difficulty)}, ${qq.is_published}) ON CONFLICT (id) DO UPDATE SET prompt = EXCLUDED.prompt, passage_or_context = EXCLUDED.passage_or_context, options = EXCLUDED.options, correct_answer = EXCLUDED.correct_answer, explanation = EXCLUDED.explanation, difficulty = EXCLUDED.difficulty;`
  );
}
lines.push('');

lines.push('-- 7. Daily Challenges');
for (const dc of seed.SEED_DAILY_CHALLENGES) {
  lines.push(
    `INSERT INTO public.daily_challenges (id, challenge_date, word_id, sentence_of_the_day, sentence_meaning, grammar_tip_title, grammar_tip_body, daily_challenge_prompt, daily_challenge_answer, mini_quiz_question_ids, is_published) VALUES (${sqlStr(
      toUuid(dc.id)
    )}, ${sqlStr(dc.challenge_date)}, ${sqlStr(toUuid(dc.word_id))}, ${sqlStr(
      dc.sentence_of_the_day
    )}, ${sqlStr(dc.sentence_meaning)}, ${sqlStr(dc.grammar_tip_title)}, ${sqlStr(
      dc.grammar_tip_body
    )}, ${sqlStr(dc.daily_challenge_prompt)}, ${sqlStr(
      dc.daily_challenge_answer
    )}, ${sqlUuidArray(dc.mini_quiz_question_ids)}, ${dc.is_published}) ON CONFLICT (challenge_date) DO UPDATE SET word_id = EXCLUDED.word_id, sentence_of_the_day = EXCLUDED.sentence_of_the_day, sentence_meaning = EXCLUDED.sentence_meaning, grammar_tip_title = EXCLUDED.grammar_tip_title, grammar_tip_body = EXCLUDED.grammar_tip_body, daily_challenge_prompt = EXCLUDED.daily_challenge_prompt, daily_challenge_answer = EXCLUDED.daily_challenge_answer, mini_quiz_question_ids = EXCLUDED.mini_quiz_question_ids;`
  );
}
lines.push('');
lines.push('COMMIT;');

fs.writeFileSync(outFile, lines.join('\n'), 'utf8');
console.log(`Generated ${outFile} (${lines.length} lines)`);
