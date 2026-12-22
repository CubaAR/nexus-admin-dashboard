import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDateRange } from '../../../shared/hooks/useDateRange';
import { downloadCsvFile } from '../../../shared/utils/downloadCsv';
import { useUiStore } from '../../../store/useUiStore';
import { usePeriodMetrics } from '../../overview/hooks/usePeriodMetrics';
import { dateRangeOptions } from '../../overview/utils/analytics';
import { getReportRows, makeReportCsv } from '../utils/reports';

export function useReports() {
  const [range] = useDateRange();
  const [searchParams, setSearchParams] = useSearchParams();
  const notify = useUiStore((s) => s.notify);
  const reportType = searchParams.get('view') === 'daily' ? 'daily' : 'performance';

  const setReportType = useCallback(
    (nextType) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        if (nextType === 'daily') next.set('view', 'daily');
        else next.delete('view');
        return next;
      });
    },
    [setSearchParams],
  );

  const { metrics, categories, paymentMethods, dailyMetrics, loading, error, reload } =
    usePeriodMetrics(range);
  const selectedRows = useMemo(
    () => getReportRows(dailyMetrics, range).filter((row) => row.orders > 0),
    [dailyMetrics, range],
  );
  const rangeLabel =
    dateRangeOptions.find((option) => option.value === range)?.label ?? 'Selected range';
  const download = useCallback(() => {
    try {
      downloadCsvFile(
        `nexus-report-${range}-${new Date().toISOString().slice(0, 10)}.csv`,
        makeReportCsv(rangeLabel, selectedRows),
      );
      notify(`Exported ${selectedRows.length} days for ${rangeLabel.toLowerCase()}.`);
    } catch {
      notify('The report could not be exported.', 'error');
    }
  }, [range, rangeLabel, selectedRows, notify]);

  return {
    reportType,
    setReportType,
    metrics,
    selectedRows,
    categories,
    paymentMethods,
    loading,
    error,
    reload,
    rangeLabel,
    previousLabel: `Previous ${rangeLabel.toLowerCase()}`,
    download,
  };
}
