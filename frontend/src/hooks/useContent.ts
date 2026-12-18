import { useCallback, useEffect, useState } from 'react';
import type { PortfolioContent } from '../types/portfolio';

interface UseContentResult {
  content: PortfolioContent | null;
  loading: boolean;
  error: string | null;
  retry: () => void;
}

export function useContent(): UseContentResult {
  const [content, setContent] = useState<PortfolioContent | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState<number>(0);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/content/', {
          method: 'GET',
          headers: { Accept: 'application/json' },
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(`Unable to load portfolio content (status ${res.status}).`);
        }
        const data = (await res.json()) as PortfolioContent;
        setContent(data);
      } catch (err) {
        if (controller.signal.aborted) return;
        const message =
          err instanceof Error
            ? err.message
            : 'Unable to load portfolio content. Please try again.';
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void load();

    return () => {
      controller.abort();
    };
  }, [attempt]);

  return { content, loading, error, retry };
}
