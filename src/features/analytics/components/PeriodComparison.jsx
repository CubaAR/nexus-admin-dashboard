import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { exactCurrency, integerFormat } from '../../../shared/utils/formatters';
import { percentageChange } from '../../../shared/utils/metrics';
export function PeriodComparison({ metrics }) {
  const currentAov = metrics.current.orders ? metrics.current.revenue / metrics.current.orders : 0;
  const previousAov = metrics.previous.orders
    ? metrics.previous.revenue / metrics.previous.orders
    : 0;
  const rows = [
    {
      label: 'Gross order value',
      current: exactCurrency.format(metrics.current.revenue),
      previous: exactCurrency.format(metrics.previous.revenue),
      change: percentageChange(metrics.current.revenue, metrics.previous.revenue),
    },
    {
      label: 'Orders',
      current: integerFormat.format(metrics.current.orders),
      previous: integerFormat.format(metrics.previous.orders),
      change: percentageChange(metrics.current.orders, metrics.previous.orders),
    },
    {
      label: 'Average order value',
      current: exactCurrency.format(currentAov),
      previous: exactCurrency.format(previousAov),
      change: percentageChange(currentAov, previousAov),
    },
    {
      label: 'Customers',
      current: integerFormat.format(metrics.current.customers),
      previous: integerFormat.format(metrics.previous.customers),
      change: percentageChange(metrics.current.customers, metrics.previous.customers),
    },
  ];
  return (
    <section className="dashboard-card comparison-card" aria-labelledby="comparison-title">
      <div className="card-heading">
        <div>
          <h2 id="comparison-title">Period comparison</h2>
          <p>Selected period versus the previous period</p>
        </div>
      </div>
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th scope="col">Metric</th>
              <th scope="col">Current</th>
              <th scope="col">Previous</th>
              <th scope="col">Change</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const positive = row.change >= 0;
              const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;
              return (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>{row.current}</td>
                  <td>{row.previous}</td>
                  <td>
                    <span className={`stat-change ${positive ? 'is-positive' : 'is-negative'}`}>
                      <TrendIcon size={13} />
                      {Math.abs(row.change).toFixed(1)}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
