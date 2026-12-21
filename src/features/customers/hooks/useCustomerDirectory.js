import { useCallback, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MANAGEMENT_PAGE_SIZE } from '../../../shared/constants/management';
import { useOrders } from '../../orders/hooks/useOrders';
import {
  customerNewInLastDays,
  filterAndSortCustomers,
  indexOrdersByCustomer,
} from '../utils/customerManagement';

const VALID_STATUSES = new Set(['All statuses', 'Active', 'Inactive']);
const VALID_SINCE = new Set(['all', '30', '90', '365']);
const VALID_SORT_KEYS = new Set(['name', 'registeredAt', 'orders', 'spend']);

function parsePageParam(value) {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) && parsed >= 1 ? parsed - 1 : 0;
}

export function useCustomerDirectory(customers, toggleStatus) {
  const { orders } = useOrders();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selected, setSelected] = useState(null);

  const search = searchParams.get('q') ?? '';
  const statusParam = searchParams.get('status');
  const status = statusParam && VALID_STATUSES.has(statusParam) ? statusParam : 'All statuses';
  const sinceParam = searchParams.get('since');
  const since = sinceParam && VALID_SINCE.has(sinceParam) ? sinceParam : 'all';

  const sort = useMemo(() => {
    const sortParam = searchParams.get('sort');
    const dirParam = searchParams.get('dir');
    const key = sortParam && VALID_SORT_KEYS.has(sortParam) ? sortParam : 'registeredAt';
    const desc = dirParam ? dirParam !== 'asc' : true;
    return { key, desc };
  }, [searchParams]);

  const orderData = useMemo(() => indexOrdersByCustomer(customers, orders), [customers, orders]);
  const rows = useMemo(
    () => filterAndSortCustomers(customers, orderData, search, status, since, sort),
    [customers, orderData, search, status, since, sort],
  );

  const stats = useMemo(() => {
    const now = Date.now();
    const active = customers.filter((customer) => customer.status === 'Active').length;
    const spend = customers.reduce(
      (total, customer) => total + (orderData.get(customer.email.toLowerCase())?.total ?? 0),
      0,
    );
    const newCount = customers.filter((customer) =>
      customerNewInLastDays(customer, 30, now),
    ).length;
    const activeShare = customers.length ? (active / customers.length) * 100 : 0;
    return { active, spend, newCount, activeShare };
  }, [customers, orderData]);

  const pageCount = Math.max(1, Math.ceil(rows.length / MANAGEMENT_PAGE_SIZE));
  const rawPage = parsePageParam(searchParams.get('page'));
  const page = Math.min(rawPage, pageCount - 1);
  const visible = useMemo(
    () => rows.slice(page * MANAGEMENT_PAGE_SIZE, (page + 1) * MANAGEMENT_PAGE_SIZE),
    [rows, page],
  );

  const setPage = useCallback(
    (nextPage) => {
      const safePage = Math.max(0, Math.min(Math.floor(nextPage), pageCount - 1));
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (safePage <= 0) next.delete('page');
        else next.set('page', String(safePage + 1));
        return next;
      });
    },
    [pageCount, setSearchParams],
  );

  const setSearch = useCallback(
    (value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          if (value) next.set('q', value);
          else next.delete('q');
          next.delete('page');
          return next;
        },
        { replace: true },
      );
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
        next.delete('page');
        return next;
      });
    },
    [setSearchParams],
  );

  const setSince = useCallback(
    (value) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (value && value !== 'all' && VALID_SINCE.has(value)) {
          next.set('since', value);
        } else {
          next.delete('since');
        }
        next.delete('page');
        return next;
      });
    },
    [setSearchParams],
  );

  const getOrders = useCallback(
    (customer) => orderData.get(customer.email.toLowerCase())?.orders ?? [],
    [orderData],
  );
  const getSpend = useCallback(
    (customer) => orderData.get(customer.email.toLowerCase())?.total ?? 0,
    [orderData],
  );

  const clear = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        next.delete('q');
        next.delete('status');
        next.delete('since');
        next.delete('sort');
        next.delete('dir');
        next.delete('page');
        return next;
      },
      { replace: true },
    );
  }, [setSearchParams]);

  const changeSort = useCallback(
    (key) => {
      if (!VALID_SORT_KEYS.has(key)) return;
      const nextDesc = sort.key === key ? !sort.desc : key !== 'name';
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (key === 'registeredAt' && nextDesc) {
          next.delete('sort');
          next.delete('dir');
        } else {
          next.set('sort', key);
          next.set('dir', nextDesc ? 'desc' : 'asc');
        }
        next.delete('page');
        return next;
      });
    },
    [sort, setSearchParams],
  );

  return {
    search,
    setSearch,
    status,
    setStatus,
    since,
    setSince,
    sort,
    page,
    setPage,
    pageCount,
    rows,
    visible,
    selected,
    setSelected,
    orderData,
    getOrders,
    getSpend,
    toggleStatus,
    changeSort,
    clear,
    active: stats.active,
    spend: stats.spend,
    newCount: stats.newCount,
    activeShare: stats.activeShare,
  };
}
