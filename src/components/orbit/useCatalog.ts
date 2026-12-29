import { useEffect, useState } from 'react';
export type Catalog<T> = { data: T; state: 'loading' | 'ready' | 'unavailable'; retry: () => void };
export function useCatalog<T>(
  load: (signal: AbortSignal) => Promise<T>,
  fallback: T,
  initial: T,
): Catalog<T> {
  const [data, setData] = useState<T>(initial);
  const [state, setState] = useState<'loading' | 'ready' | 'unavailable'>('loading');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    load(controller.signal)
      .then((result) => {
        if (controller.signal.aborted) return;
        setData(result);
        setState('ready');
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        setData(fallback);
        setState('unavailable');
      });
    return () => controller.abort();
  }, [load, fallback, attempt]);

  return {
    data,
    state,
    retry: () => {
      setState('loading');
      setAttempt((value) => value + 1);
    },
  };
}
