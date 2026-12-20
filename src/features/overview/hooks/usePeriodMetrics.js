import { useMemo } from 'react';
import {
  categorySales,
  comparePeriods,
  createDailyMetrics,
  dateRangeOptions,
  paymentMethodSales,
} from '../utils/analytics';
import { useOrders } from '../../orders/hooks/useOrders';

export function usePeriodMetrics(range) {
  const { orders, loading, error, reload } = useOrders();
  const dailyMetrics = useMemo(() => createDailyMetrics(new Date(), orders), [orders]);
  const metrics = useMemo(() => comparePeriods(dailyMetrics, range), [dailyMetrics, range]);
  const periodOrders = useMemo(() => {
    const days = dateRangeOptions.find((option) => option.value === range)?.days ?? 30;
    const today = new Date();
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    start.setDate(start.getDate() - days + 1);
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 23, 59, 59, 999);
    return orders.filter((order) => order.date >= start && order.date <= end);
  }, [orders, range]);
  const categories = useMemo(() => categorySales(periodOrders), [periodOrders]);
  const paymentMethods = useMemo(() => paymentMethodSales(periodOrders), [periodOrders]);
  return {
    dailyMetrics,
    metrics,
    categories,
    paymentMethods,
    orders,
    periodOrders,
    loading,
    error,
    reload,
  };
}
