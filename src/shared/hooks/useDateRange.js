import { useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDashboardStore } from '../../store/useDashboardStore';

const VALID_RANGES = new Set(['7d', '30d', '90d', '12m']);

export function useDateRange(initial = '30d') {
  const [searchParams, setSearchParams] = useSearchParams();
  const storeRange = useDashboardStore((s) => s.dateRange);
  const setStoreRange = useDashboardStore((s) => s.setDateRange);

  const paramRange = searchParams.get('range');
  const range =
    paramRange && VALID_RANGES.has(paramRange)
      ? paramRange
      : VALID_RANGES.has(storeRange)
        ? storeRange
        : initial;

  useEffect(() => {
    if (paramRange && VALID_RANGES.has(paramRange) && paramRange !== storeRange) {
      setStoreRange(paramRange);
    }
  }, [paramRange, storeRange, setStoreRange]);

  const setRange = useCallback(
    (nextRange) => {
      if (!VALID_RANGES.has(nextRange)) return;
      setStoreRange(nextRange);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.set('range', nextRange);
        return next;
      });
    },
    [setStoreRange, setSearchParams],
  );

  return [range, setRange];
}
