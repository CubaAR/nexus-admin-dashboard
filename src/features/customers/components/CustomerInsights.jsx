import { currency, integerFormat } from '../../../shared/utils/formatters';
export function CustomerInsights({ total, active, newCount, spend, activeShare }) {
  return (
    <section className="customer-insights" aria-label="Customer base insights">
      <div className="customer-total">
        <span>Customer base</span>
        <strong>{integerFormat.format(total)}</strong>
        <small>{integerFormat.format(active)} active customers</small>
      </div>
      <div className="customer-segments">
        <div className="customer-segments-heading">
          <strong>Customer segments</strong>
          <span>{Math.round(activeShare)}% active</span>
        </div>
        <div
          className="customer-segment-bar"
          role="img"
          aria-label={`${active} active and ${total - active} inactive customers`}
        >
          <span style={{ width: `${activeShare}%` }} />
        </div>
        <div className="customer-segment-legend">
          <span>
            <i className="segment-active-dot" />
            Active <strong>{active}</strong>
          </span>
          <span>
            <i className="segment-inactive-dot" />
            Inactive <strong>{total - active}</strong>
          </span>
        </div>
      </div>
      <div className="customer-insight-metrics">
        <div>
          <span>New in 30 days</span>
          <strong>{integerFormat.format(newCount)}</strong>
        </div>
        <div>
          <span>Lifetime spend</span>
          <strong>{currency.format(spend)}</strong>
        </div>
        <div>
          <span>Average per customer</span>
          <strong>{currency.format(total ? spend / total : 0)}</strong>
        </div>
      </div>
    </section>
  );
}
