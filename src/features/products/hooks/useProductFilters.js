import { useCallback, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDashboardStore } from '../../../store/useDashboardStore';

const VALID_STATUSES = new Set(['All statuses', 'Active', 'Draft', 'Archived']);

export function useProductFilters() {
  const [searchParams, setSearchParams] = useSearchParams();
  const setStoreCategoryFilter = useDashboardStore((s) => s.setCategoryFilter);

  const query = searchParams.get('q') ?? '';
  const category = searchParams.get('category') || 'All categories';
  const statusParam = searchParams.get('status');
  const status = statusParam && VALID_STATUSES.has(statusParam) ? statusParam : 'All statuses';
  const lowOnly = searchParams.get('low') === '1';

  useEffect(() => {
    setStoreCategoryFilter(category);
  }, [category, setStoreCategoryFilter]);

  const setQuery = useCallback(
    (value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value) next.set('q', value);
          else next.delete('q');
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const setCategory = useCallback(
    (value) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value && value !== 'All categories') next.set('category', value);
        else next.delete('category');
        return next;
      });
    },
    [setSearchParams],
  );

  const setStatus = useCallback(
    (value) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value && value !== 'All statuses' && VALID_STATUSES.has(value)) {
          next.set('status', value);
        } else {
          next.delete('status');
        }
        return next;
      });
    },
    [setSearchParams],
  );

  const setLowOnly = useCallback(
    (value) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set('low', '1');
        else next.delete('low');
        return next;
      });
    },
    [setSearchParams],
  );

  const clearFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('q');
        next.delete('category');
        next.delete('status');
        next.delete('low');
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  return {
    query,
    category,
    status,
    lowOnly,
    setQuery,
    setCategory,
    setStatus,
    setLowOnly,
    clearFilters,
  };
}
