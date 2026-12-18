import { RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="mx-auto max-w-[1000px] px-5 py-16 sm:px-8">
      <div
        role="alert"
        className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center"
      >
        <h1 className="text-2xl font-semibold text-[var(--text)]">
          Portfolio content could not be loaded
        </h1>
        <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-muted)]">{message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[var(--accent)] px-4 py-2 text-sm font-medium text-[var(--accent-fg)] transition-opacity hover:opacity-90"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Retry
        </button>
      </div>
    </div>
  );
}
