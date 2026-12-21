import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MANAGEMENT_PAGE_SIZE } from '../../../shared/constants/management';
import { filterAndSortOrders, summarizeOrders } from '../utils/orderManagement';

const VALID_ORDER_STATUSES = new Set([
  'All statuses',
  'Pending',
  'Processing',
  'Shipped',
  'Delivered',
  'Cancelled',
]);
const VALID_PAYMENT_STATUSES = new Set(['All payments', 'Paid', 'Pending', 'Refunded']);
const VALID_DATE_RANGES = new Set(['all', '7d', '30d', '90d', '12m']);
const VALID_SORT_KEYS = new Set(['id', 'date', 'amount']);

function parsePageParam(value) {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed - 1 : 0;
}

export function useOrderManagement(orders) {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => {
    const orderStatusParam = searchParams.get('orderStatus');
    const paymentStatusParam = searchParams.get('paymentStatus');
    const dateRangeParam = searchParams.get('dateRange');
    return {
      search: searchParams.get('q') ?? '',
      orderStatus:
        orderStatusParam && VALID_ORDER_STATUSES.has(orderStatusParam)
          ? orderStatusParam
          : 'All statuses',
      paymentStatus:
        paymentStatusParam && VALID_PAYMENT_STATUSES.has(paymentStatusParam)
          ? paymentStatusParam
          : 'All payments',
      dateRange: dateRangeParam && VALID_DATE_RANGES.has(dateRangeParam) ? dateRangeParam : 'all',
    };
  }, [searchParams]);

  const sort = useMemo(() => {
    const sortParam = searchParams.get('sort');
    const dirParam = searchParams.get('dir');
    return {
      key: sortParam && VALID_SORT_KEYS.has(sortParam) ? sortParam : 'date',
      direction: dirParam === 'asc' ? 'asc' : 'desc',
    };
  }, [searchParams]);

  const filteredOrders = useMemo(
    () => filterAndSortOrders(orders, filters, sort),
    [orders, filters, sort],
  );
  const summary = useMemo(() => summarizeOrders(filteredOrders), [filteredOrders]);

  const maxPage = Math.max(0, Math.ceil(filteredOrders.length / MANAGEMENT_PAGE_SIZE) - 1);
  const rawPage = parsePageParam(searchParams.get('page'));
  const page = Math.min(rawPage, maxPage);

  const setPage = useCallback(
    (nextPage) => {
      const safePage = Math.max(0, Math.floor(nextPage));
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (safePage <= 0) next.delete('page');
        else next.set('page', String(safePage + 1));
        return next;
      });
    },
    [setSearchParams],
  );

  const changeFilters = useCallback(
    (nextFilters) => {
      const searchChanged = nextFilters.search !== filters.search;
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (nextFilters.search) next.set('q', nextFilters.search);
          else next.delete('q');

          if (nextFilters.orderStatus && nextFilters.orderStatus !== 'All statuses') {
            next.set('orderStatus', nextFilters.orderStatus);
          } else {
            next.delete('orderStatus');
          }

          if (nextFilters.paymentStatus && nextFilters.paymentStatus !== 'All payments') {
            next.set('paymentStatus', nextFilters.paymentStatus);
          } else {
            next.delete('paymentStatus');
          }

          if (nextFilters.dateRange && nextFilters.dateRange !== 'all') {
            next.set('dateRange', nextFilters.dateRange);
          } else {
            next.delete('dateRange');
          }

          next.delete('page');
          return next;
        },
        { replace: searchChanged },
      );
    },
    [filters.search, setSearchParams],
  );

  const changeSort = useCallback(
    (key) => {
      if (!VALID_SORT_KEYS.has(key)) return;
      const nextDirection = sort.key === key && sort.direction === 'asc' ? 'desc' : 'asc';
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (key === 'date' && nextDirection === 'desc') {
          next.delete('sort');
          next.delete('dir');
        } else {
          next.set('sort', key);
          next.set('dir', nextDirection);
        }
        next.delete('page');
        return next;
      });
    },
    [sort, setSearchParams],
  );

  const clearFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('q');
        next.delete('orderStatus');
        next.delete('paymentStatus');
        next.delete('dateRange');
        next.delete('sort');
        next.delete('dir');
        next.delete('page');
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  return {
    filters,
    sort,
    page,
    filteredOrders,
    summary,
    setPage,
    changeFilters,
    changeSort,
    clearFilters,
  };
}
