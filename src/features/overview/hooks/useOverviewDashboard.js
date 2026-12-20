import { useCallback, useMemo } from 'react';
import { LOW_STOCK_THRESHOLD } from '../../../shared/constants/management';
import { useDateRange } from '../../../shared/hooks/useDateRange';
import { downloadCsvFile } from '../../../shared/utils/downloadCsv';
import { useProducts } from '../../products/hooks/useProducts';
import {
  dateRangeOptions,
  makeSummaryCsv,
  orderActivityFromRecords,
  recentOrdersFromRecords,
  topProductsFromOrders,
} from '../utils/analytics';
import { usePeriodMetrics } from './usePeriodMetrics';

export function useOverviewDashboard() {
  const [range, setRange] = useDateRange();
  const {
    metrics,
    categories,
    orders,
    periodOrders,
    loading: periodLoading,
    error: periodError,
    reload: reloadPeriod,
  } = usePeriodMetrics(range);
  const {
    products,
    loading: productsLoading,
    error: productsError,
    reload: reloadProducts,
  } = useProducts();

  const recentOrders = useMemo(() => recentOrdersFromRecords(periodOrders), [periodOrders]);
  const topProducts = useMemo(() => topProductsFromOrders(periodOrders), [periodOrders]);
  const activityItems = useMemo(() => orderActivityFromRecords(periodOrders), [periodOrders]);

  const actionRequired = useMemo(() => {
    const pendingOrders = orders.filter((order) => order.orderStatus === 'Pending');
    const pendingOrdersValue = pendingOrders.reduce((sum, order) => sum + order.amount, 0);
    const lowStockProducts = products
      .filter((product) => product.status !== 'Archived' && product.stock <= LOW_STOCK_THRESHOLD)
      .sort((a, b) => a.stock - b.stock);
    const outOfStockCount = lowStockProducts.filter((product) => product.stock === 0).length;

    return {
      pendingOrdersCount: pendingOrders.length,
      pendingOrdersValue,
      lowStockProducts,
      lowStockCount: lowStockProducts.length,
      outOfStockCount,
    };
  }, [orders, products]);

  const loading = periodLoading || productsLoading;
  const error = periodError || productsError;
  const reload = useCallback(
    () => Promise.all([reloadPeriod(), reloadProducts()]),
    [reloadPeriod, reloadProducts],
  );

  const exportReport = useCallback(() => {
    try {
      const rangeLabel =
        dateRangeOptions.find((option) => option.value === range)?.label ?? 'Selected range';
      downloadCsvFile(
        `nexus-overview-${new Date().toISOString().slice(0, 10)}.csv`,
        makeSummaryCsv(rangeLabel, metrics),
      );
    } catch (err) {
      console.error('Could not export the overview report.', err);
    }
  }, [range, metrics]);

  return {
    range,
    setRange,
    metrics,
    categories,
    orders,
    recentOrders,
    topProducts,
    activityItems,
    actionRequired,
    loading,
    error,
    reload,
    exportReport,
  };
}
