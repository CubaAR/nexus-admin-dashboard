import { Download, Printer } from 'lucide-react';
import { useDateRange } from '../../../shared/hooks/useDateRange';
import { formatDate } from '../../../shared/utils/formatters';
import { dateRangeOptions } from '../../overview/utils/analytics';

export function ReportsHeader({ reportType, selectedRows, onReportTypeChange, onDownload }) {
  const [range, setRange] = useDateRange();
  const hasRows = selectedRows.length > 0;
  const periodLabel = hasRows
    ? `${formatDate(selectedRows[0].date, { month: 'short', day: 'numeric', year: 'numeric' })} – ${formatDate(selectedRows[selectedRows.length - 1].date, { month: 'short', day: 'numeric', year: 'numeric' })}`
    : 'No orders in selected period';

  return (
    <>
      <header className="reports-heading">
        <div>
          <div className="page-eyebrow">
            YOUR WORKSPACE <span className="eyebrow-dot">•</span> INSIGHTS
          </div>
          <h1>Reports</h1>
          <p>Review your store performance and export period summaries.</p>
          <span className="report-period-note">{periodLabel}</span>
        </div>
        <div className="reports-controls">
          <label className="report-range-label">
            <span className="sr-only">Report date range</span>
            <select value={range} onChange={(event) => setRange(event.target.value)}>
              {dateRangeOptions.map((option) => (
                <option value={option.value} key={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="report-print-button"
            disabled={!hasRows}
            onClick={() => window.print()}
          >
            <Printer size={15} />
            <span>Print</span>
          </button>
          <button
            type="button"
            className="orders-export-button"
            disabled={!hasRows}
            onClick={onDownload}
          >
            <Download size={15} />
            <span>Export CSV</span>
          </button>
        </div>
      </header>
      <div className="report-type-toolbar">
        <label>
          <span>Report view</span>
          <select value={reportType} onChange={(event) => onReportTypeChange(event.target.value)}>
            <option value="performance">Performance overview</option>
            <option value="daily">Daily records</option>
          </select>
        </label>
      </div>
    </>
  );
}
