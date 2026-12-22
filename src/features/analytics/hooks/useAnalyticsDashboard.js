import { useCallback, useMemo } from 'react';
import { useDateRange } from '../../../shared/hooks/useDateRange';
import { downloadCsvFile } from '../../../shared/utils/downloadCsv';
import { useCustomers } from '../../customers/hooks/useCustomers';
import { useOrders } from '../../orders/hooks/useOrders';
import { useProducts } from '../../products/hooks/useProducts';
import {
  buildRevenueAovSeries,
  computeBiKpis,
  computeCatalogPulse,
  computeFulfillmentFunnel,
  computePaymentBreakdown,
  computeTopCustomers,
  filterOrdersByRange,
} from '../utils/analyticsBi';
import { makeAnalyticsCsv } from '../utils/analyticsExport';

export function useAnalyticsDashboard() {
  const [range, setRange] = useDateRange();
  const { orders, loading: ordersLoading, error: ordersError, reload: reloadOrders } = useOrders();
  const {
    customers,
    loading: customersLoading,
    error: customersError,
    reload: reloadCustomers,
  } = useCustomers();
  const {
    products,
    loading: productsLoading,
    error: productsError,
    reload: reloadProducts,
  } = useProducts();

  const loading = ordersLoading || customersLoading || productsLoading;
  const error = ordersError || customersError || productsError;

  const reload = useCallback(
    () => Promise.all([reloadOrders(), reloadCustomers(), reloadProducts()]),
    [reloadOrders, reloadCustomers, reloadProducts],
  );

  const { currentOrders, previousOrders, rangeLabel } = useMemo(
    () => filterOrdersByRange(orders, range),
    [orders, range],
  );

  const kpis = useMemo(
    () =>
      computeBiKpis({
        currentOrders,
        previousOrders,
        allOrders: orders,
        customers,
      }),
    [currentOrders, previousOrders, orders, customers],
  );

  const funnel = useMemo(() => computeFulfillmentFunnel(currentOrders), [currentOrders]);
  const trendSeries = useMemo(
    () => buildRevenueAovSeries(currentOrders, range),
    [currentOrders, range],
  );
  const topCustomers = useMemo(
    () => computeTopCustomers(currentOrders, customers, 6),
    [currentOrders, customers],
  );
  const paymentBreakdown = useMemo(() => computePaymentBreakdown(currentOrders), [currentOrders]);
  const catalogPulse = useMemo(
    () => computeCatalogPulse(products, currentOrders),
    [products, currentOrders],
  );

  const exportReport = useCallback(() => {
    try {
      downloadCsvFile(
        `nexus-analytics-${new Date().toISOString().slice(0, 10)}.csv`,
        makeAnalyticsCsv({ rangeLabel, kpis, funnel, topCustomers }),
      );
    } catch (err) {
      console.error('Could not export the analytics report.', err);
    }
  }, [rangeLabel, kpis, funnel, topCustomers]);

  return {
    range,
    setRange,
    rangeLabel,
    orders,
    customers,
    products,
    kpis,
    funnel,
    trendSeries,
    topCustomers,
    paymentBreakdown,
    catalogPulse,
    loading,
    error,
    reload,
    exportReport,
  };
}
