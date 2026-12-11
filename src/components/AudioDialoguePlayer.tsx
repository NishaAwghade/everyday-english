import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eye, EyeOff, Pause, Play, Volume2 } from 'lucide-react';
import { isSpeechSupported, speakLinesSequentially, speakText, stopSpeaking } from '../utils/speech';
import { normalizeTextAnswer } from '../utils/quizScoring';

export function AudioDialoguePlayer({
  lines,
  title = 'Audio Dialogue',
  hideTranscriptInitially = false,
}: {
  lines: { speaker: string; text: string }[];
  title?: string;
  hideTranscriptInitially?: boolean;
}) {
  const [playingIdx, setPlayingIdx] = useState<number | null>(null);
  const [rate, setRate] = useState<number>(0.95);
  const [showTranscript, setShowTranscript] = useState(!hideTranscriptInitially);
  const cancelRef = useRef<(() => void) | null>(null);
  const speechOk = isSpeechSupported();

  useEffect(() => {
    return () => {
      cancelRef.current?.();
      stopSpeaking();
    };
  }, []);

  const handlePlayAll = () => {
    if (playingIdx !== null) {
      cancelRef.current?.();
      setPlayingIdx(null);
      return;
    }
    cancelRef.current = speakLinesSequentially(lines, rate, (idx) => {
      setPlayingIdx(idx);
    });
  };

  return (
    <div className="surface-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ivory-200 pb-4">
        <div className="flex items-center gap-2.5">
          <Volume2 className="h-5 w-5 text-sage-600" aria-hidden="true" />
          <h4 className="font-display text-lg font-semibold text-forest-900">{title}</h4>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="speech-rate" className="text-xs font-medium text-forest-700">
            Speed:
          </label>
          <select
            id="speech-rate"
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="rounded-md border border-ivory-300 bg-ivory-50 px-2 py-1 text-xs font-medium text-forest-900"
          >
            <option value={0.75}>0.75x (Slow)</option>
            <option value={0.95}>1.0x (Normal)</option>
            <option value={1.15}>1.15x (Natural fast)</option>
          </select>

          {speechOk && (
            <button type="button" onClick={handlePlayAll} className="btn-primary px-3.5 py-1.5 text-xs">
              {playingIdx !== null ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Stop Audio
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Play Full Audio
                </>
              )}
            </button>
          )}

          {hideTranscriptInitially && (
            <button
              type="button"
              onClick={() => setShowTranscript((v) => !v)}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              {showTranscript ? (
                <>
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Hide Transcript
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  Show Transcript
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {!speechOk && (
        <p className="mt-3 text-xs text-forest-700">
          Your browser does not support built-in speech synthesis. Use the written script below to practise aloud.
        </p>
      )}

      {showTranscript ? (
        <div className="mt-4 space-y-2.5">
          {lines.map((item, idx) => (
            <div
              key={`${item.speaker}-${idx}`}
              className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm transition-colors ${
                playingIdx === idx
                  ? 'border-sage-500 bg-sage-50'
                  : 'border-ivory-200 bg-ivory-50'
              }`}
            >
              <div>
                <span className="font-semibold text-sage-700">{item.speaker}: </span>
                <span className="text-forest-900">{item.text}</span>
              </div>
              {speechOk && (
                <button
                  type="button"
                  onClick={() => speakText(item.text, { rate })}
                  aria-label={`Play line by ${item.speaker}`}
                  className="shrink-0 rounded-md p-1.5 text-sage-700 hover:bg-sage-100"
                >
                  <Volume2 className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          ))}
        </div>
      ) : (
        <p className="mt-4 rounded-lg bg-ivory-100 px-4 py-3 text-sm text-forest-700">
          Listen carefully to the audio first, then click "Show Transcript" whenever you want to check every word.
        </p>
      )}
    </div>
  );
}

export function DictationExercise({ sentences }: { sentences: string[] }) {
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const speechOk = isSpeechSupported();

  return (
    <div className="surface-card p-5">
      <h4 className="font-display text-lg font-semibold text-forest-900">Dictation Practice</h4>
      <p className="mt-1 text-sm text-forest-700">
        Play each sentence, type exactly what you hear, and check your spelling and punctuation.
      </p>

      <div className="mt-4 space-y-4">
        {sentences.map((target, idx) => {
          const value = inputs[idx] ?? '';
          const isChecked = Boolean(checked[idx]);
          const isMatch = normalizeTextAnswer(value) === normalizeTextAnswer(target);

          return (
            <div key={idx} className="rounded-lg border border-ivory-300 bg-ivory-50 p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-sage-700">
                  Dictation {idx + 1}
                </span>
                <div className="flex gap-2">
                  {speechOk && (
                    <>
                      <button
                        type="button"
                        onClick={() => speakText(target, { rate: 0.78 })}
                        className="btn-secondary px-3 py-1 text-xs"
                      >
                        <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Play Slow
                      </button>
                      <button
                        type="button"
                        onClick={() => speakText(target, { rate: 0.98 })}
                        className="btn-secondary px-3 py-1 text-xs"
                      >
                        <Play className="h-3.5 w-3.5" aria-hidden="true" />
                        Play Normal
                      </button>
                    </>
                  )}
                </div>
              </div>

              <label htmlFor={`dictation-${idx}`} className="sr-only">
                Type sentence {idx + 1}
              </label>
              <input
                id={`dictation-${idx}`}
                type="text"
                value={value}
                onChange={(e) => setInputs((prev) => ({ ...prev, [idx]: e.target.value }))}
                placeholder="Type what you hear..."
                className="input-field bg-white"
              />

              <div className="mt-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setChecked((prev) => ({ ...prev, [idx]: true }))}
                  className="btn-primary px-3.5 py-1.5 text-xs"
                >
                  Check Dictation
                </button>
                {isChecked && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold ${
                      isMatch ? 'text-sage-700' : 'text-forest-800'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    {isMatch ? 'Exact match!' : `Reference: "${target}"`}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
