import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Sparkles, Volume2 } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { LoadingState } from '../components/StateFeedback';
import { InteractiveQuizRunner } from '../components/InteractiveQuizRunner';
import { fetchDailyLearning } from '../services/dataService';
import type { DailyChallenge, QuizQuestion, VocabularyItem } from '../types/database';
import { isSpeechSupported, speakText } from '../utils/speech';

export function DailyPage() {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [dailyWord, setDailyWord] = useState<VocabularyItem | null>(null);
  const [miniQuiz, setMiniQuiz] = useState<QuizQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [userDraft, setUserDraft] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);

  useEffect(() => {
    fetchDailyLearning().then((data) => {
      setChallenge(data.challenge);
      setDailyWord(data.dailyWord);
      setMiniQuiz(data.miniQuiz);
      setLoading(false);
    });
  }, []);

  if (loading || !challenge || !dailyWord) {
    return (
      <div className="container-page py-10">
        <LoadingState message="Loading today’s English practice..." />
      </div>
    );
  }

  return (
    <div className="container-page py-10">
      <PageMeta
        title="Daily Learning"
        description="Build a steady daily habit with Word of the Day, Sentence of the Day, Grammar Tip, Daily Challenge, and Mini Quiz."
      />
      <Breadcrumbs items={[{ label: 'Daily Learning' }]} />

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sage-700">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            Daily 10-Minute Routine
          </span>
          <h1 className="mt-1 font-display text-3xl font-semibold text-forest-900 sm:text-4xl">
            Today’s English Practice
          </h1>
        </div>
        <Link to="/practice" className="btn-secondary">
          Full Quiz Centre
        </Link>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Word of the Day */}
        <section className="surface-card p-6">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sage-700">
              <Sparkles className="h-4 w-4 text-blush-400" aria-hidden="true" />
              Word of the Day
            </span>
            <span className="badge-level">{dailyWord.level_code}</span>
          </div>
          <div className="mt-3 flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl font-semibold text-forest-900">
                {dailyWord.word}
              </h2>
              <p className="mt-1 text-xs text-forest-700">
                {dailyWord.pronunciation} • <span className="italic">{dailyWord.part_of_speech}</span>
              </p>
            </div>
            {isSpeechSupported() && (
              <button
                type="button"
                onClick={() => speakText(dailyWord.word)}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Listen
              </button>
            )}
          </div>
          <p className="mt-3 text-sm text-forest-900">{dailyWord.simple_definition}</p>
          {dailyWord.example_sentences[0] && (
            <p className="mt-3 rounded-lg bg-ivory-100 px-3.5 py-2.5 text-sm italic text-forest-800">
              “{dailyWord.example_sentences[0]}”
            </p>
          )}
          <p className="mt-3 text-xs text-forest-700">
            <strong>Synonyms:</strong> {dailyWord.synonyms.join(', ')}
          </p>
        </section>

        {/* Sentence of the Day */}
        <section className="surface-card p-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-sage-700">
              Sentence of the Day
            </span>
            {isSpeechSupported() && (
              <button
                type="button"
                onClick={() => speakText(challenge.sentence_of_the_day)}
                className="btn-secondary px-3 py-1.5 text-xs"
              >
                <Volume2 className="h-4 w-4" aria-hidden="true" />
                Listen
              </button>
            )}
          </div>
          <blockquote className="mt-4 rounded-xl border-l-4 border-sage-500 bg-sage-50/70 p-4 font-display text-xl text-forest-900">
            “{challenge.sentence_of_the_day}”
          </blockquote>
          <p className="mt-3 text-sm leading-relaxed text-forest-700">
            <strong className="text-forest-900">What it means: </strong>
            {challenge.sentence_meaning}
          </p>
        </section>

        {/* Grammar Tip */}
        <section className="surface-card p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-sage-700">
            Grammar Tip
          </span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-forest-900">
            {challenge.grammar_tip_title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-forest-800">
            {challenge.grammar_tip_body}
          </p>
        </section>

        {/* Daily Challenge */}
        <section className="surface-card p-6">
          <span className="text-xs font-bold uppercase tracking-wider text-sage-700">
            Daily Challenge
          </span>
          <p className="mt-2 text-base font-semibold text-forest-900">
            {challenge.daily_challenge_prompt}
          </p>
          <label htmlFor="daily-challenge-input" className="sr-only">
            Your answer to the daily challenge
          </label>
          <input
            id="daily-challenge-input"
            type="text"
            value={userDraft}
            onChange={(e) => setUserDraft(e.target.value)}
            placeholder="Write your corrected sentence here..."
            className="input-field mt-3"
          />
          <div className="mt-3 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowAnswer((v) => !v)}
              className="btn-primary px-4 py-2 text-xs"
            >
              {showAnswer ? 'Hide Suggested Answer' : 'Check Suggested Answer'}
            </button>
          </div>
          {showAnswer && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-sage-200 bg-sage-50 p-3 text-sm text-forest-900">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sage-600" aria-hidden="true" />
              <span>{challenge.daily_challenge_answer}</span>
            </div>
          )}
        </section>
      </div>

      {/* Daily Mini Quiz */}
      {miniQuiz.length > 0 && (
        <section className="mt-10 surface-card p-6 sm:p-8">
          <InteractiveQuizRunner
            questions={miniQuiz}
            quizTitle="Daily Mini Quiz"
            allowShuffle={false}
          />
        </section>
      )}
    </div>
  );
}
