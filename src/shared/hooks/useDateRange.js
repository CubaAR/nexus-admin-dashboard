import { useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';

const VALID_RANGES = new Set(['7d', '30d', '90d', '12m']);

export function useDateRange(initial = '30d') {
  const [searchParams, setSearchParams] = useSearchParams();
  const paramRange = searchParams.get('range');
  const range = paramRange && VALID_RANGES.has(paramRange) ? paramRange : initial;

  const setRange = useCallback(
    (nextRange) => {
      if (!VALID_RANGES.has(nextRange)) return;
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('range', nextRange);
        return next;
      });
    },
    [setSearchParams],
  );

  return [range, setRange];
}
