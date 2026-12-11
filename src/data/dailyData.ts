import type { DailyChallenge } from '../types/database';

export const SEED_DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: 'daily-01',
    challenge_date: '2026-12-11',
    word_id: 'voc-01',
    sentence_of_the_day:
      'Consistent ten-minute study sessions build far more fluency than occasional marathon cramming.',
    sentence_meaning:
      'Studying for just ten minutes every day helps you speak and understand English better than trying to study for hours once a week.',
    grammar_tip_title: 'Say vs. Tell — One Quick Check',
    grammar_tip_body:
      'Use "say" when you do not mention the listener ("She said the train was on time"), and use "tell" directly before a person ("She told me the train was on time"). Never write "She told that...".',
    daily_challenge_prompt:
      'Rewrite this sentence correctly: "He told that he would arrive at 9 o’clock."',
    daily_challenge_answer: 'He said that he would arrive at 9 o’clock. (or: He told me that he would arrive at 9 o’clock.)',
    mini_quiz_question_ids: ['qq-voc-01', 'qq-gram-07', 'qq-gram-10'],
    is_published: true,
  },
];
