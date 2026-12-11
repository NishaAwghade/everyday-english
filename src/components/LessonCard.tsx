import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Clock } from 'lucide-react';
import type { Lesson } from '../types/database';

interface LessonCardProps {
  lesson: Lesson;
  isCompleted?: boolean;
  isSaved?: boolean;
  onToggleSave?: (lessonId: string) => void;
}

export function LessonCard({
  lesson,
  isCompleted = false,
  isSaved = false,
  onToggleSave,
}: LessonCardProps) {
  return (
    <article className="surface-card flex flex-col justify-between p-5 hover:border-sage-300">
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge-level">{lesson.level_code}</span>
            <span className="badge-accent capitalize">{lesson.category_slug}</span>
          </div>
          {isCompleted ? (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-sage-700">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              Completed
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-xs text-forest-700">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {lesson.estimated_minutes} min
            </span>
          )}
        </div>

        <h3 className="font-display text-xl font-semibold leading-snug text-forest-900">
          <Link to={`/lessons/${lesson.slug}`} className="hover:text-sage-700 hover:underline">
            {lesson.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-forest-700">{lesson.summary}</p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-ivory-200 pt-3.5">
        <Link
          to={`/lessons/${lesson.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-700 hover:text-forest-900"
        >
          Open lesson
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>

        {onToggleSave && (
          <button
            type="button"
            onClick={() => onToggleSave(lesson.id)}
            aria-label={isSaved ? `Remove bookmark for ${lesson.title}` : `Bookmark ${lesson.title}`}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition-colors ${
              isSaved
                ? 'bg-blush-100 text-forest-900'
                : 'text-forest-700 hover:bg-ivory-200'
            }`}
          >
            <Bookmark className={`h-3.5 w-3.5 ${isSaved ? 'fill-current' : ''}`} />
            {isSaved ? 'Saved' : 'Save'}
          </button>
        )}
      </div>
    </article>
  );
}
