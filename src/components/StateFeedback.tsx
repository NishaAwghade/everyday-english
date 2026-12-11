import { AlertCircle, BookOpen, CheckCircle2, Loader2 } from 'lucide-react';
import type { ReactNode } from 'react';

export function LoadingState({ message = 'Loading content...' }: { message?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-xl border border-ivory-300 bg-white px-6 py-14 text-center"
    >
      <Loader2 className="mb-3 h-7 w-7 animate-spin text-sage-600" aria-hidden="true" />
      <p className="text-sm font-medium text-forest-800">{message}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-ivory-300 bg-white px-6 py-12 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-lg bg-sage-50 text-sage-600">
        <BookOpen className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="font-display text-xl font-semibold text-forest-900">{title}</h3>
      <p className="mt-1.5 max-w-md text-sm text-forest-700">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function AlertBanner({
  variant,
  message,
}: {
  variant: 'error' | 'success' | 'info';
  message: string;
}) {
  const styles =
    variant === 'error'
      ? 'border-blush-300 bg-blush-50 text-forest-900'
      : variant === 'success'
      ? 'border-sage-300 bg-sage-50 text-forest-900'
      : 'border-ivory-300 bg-white text-forest-800';

  const Icon = variant === 'success' ? CheckCircle2 : AlertCircle;

  return (
    <div
      role={variant === 'error' ? 'alert' : 'status'}
      className={`flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${styles}`}
    >
      <Icon
        className={`mt-0.5 h-4 w-4 shrink-0 ${
          variant === 'error' ? 'text-blush-400' : 'text-sage-600'
        }`}
        aria-hidden="true"
      />
      <span>{message}</span>
    </div>
  );
}
