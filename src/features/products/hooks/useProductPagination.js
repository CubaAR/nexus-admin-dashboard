import { useCallback, useState } from 'react';
export function useProductPagination(itemCount, pageSize) {
  const [page, setPage] = useState(0);
  const resetPage = useCallback(() => setPage(0), []);
  const pageCount = Math.max(1, Math.ceil(itemCount / pageSize));
  const start = page * pageSize;
  const visibleCount = Math.max(0, Math.min(pageSize, itemCount - start));
  function goToPage(nextPage) {
    setPage(Math.max(0, Math.min(nextPage, pageCount - 1)));
  }
  return {
    page,
    pageCount,
    start,
    end: start + visibleCount,
    setPage: goToPage,
    resetPage,
  };
}
