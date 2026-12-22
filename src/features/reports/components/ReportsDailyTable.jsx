import { exactCurrency, formatDate, integerFormat } from '../../../shared/utils/formatters';

export function ReportsDailyTable({ selectedRows, reportType, rangeLabel }) {
  const rows =
    reportType === 'daily' ? [...selectedRows].reverse() : selectedRows.slice(-12).reverse();

  return (
    <section className="dashboard-card report-data-card">
      <div className="card-heading">
        <div>
          <h2>Daily report data</h2>
          <p>
            {selectedRows.length} daily records in {rangeLabel.toLowerCase()}
          </p>
        </div>
      </div>
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Gross order value</th>
              <th>Orders</th>
              <th>Customers</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.date.toISOString()}>
                <th>{formatDate(row.date, { month: 'short', day: 'numeric', year: 'numeric' })}</th>
                <td>{exactCurrency.format(row.revenue)}</td>
                <td>{integerFormat.format(row.orders)}</td>
                <td>{integerFormat.format(row.customers)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
