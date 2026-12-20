import { Check, Package, ShoppingBag, UserRound } from 'lucide-react';
import { toValidDate } from '../../../shared/utils/formatters';

const activityIcon = {
  order: ShoppingBag,
  product: Package,
  customer: UserRound,
  complete: Check,
};

function relativeTime(date) {
  const valid = toValidDate(date);
  if (!valid) return 'Recently';
  const elapsed = Math.max(0, Date.now() - valid.getTime());
  const minutes = Math.floor(elapsed / 60_000);
  if (minutes < 60) return minutes <= 1 ? 'Just now' : `${minutes} min ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
}

export function RecentActivity({ items, className = '' }) {
  return (
    <section
      className={`dashboard-card activity-card ${className}`.trim()}
      aria-labelledby="activity-title"
    >
      <div className="card-heading">
        <div>
          <h2 id="activity-title">Recent activity</h2>
          <p>What’s happening in your store</p>
        </div>
      </div>
      {items.length ? (
        <ol className="activity-list">
          {items.map((item) => {
            const Icon = activityIcon[item.kind] ?? ShoppingBag;
            const validDate = toValidDate(item.date);
            return (
              <li key={item.id}>
                <span className={`activity-icon activity-${item.kind}`}>
                  <Icon size={14} />
                </span>
                <div className="activity-copy">
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
                {validDate ? (
                  <time dateTime={validDate.toISOString()}>{relativeTime(validDate)}</time>
                ) : (
                  <time>Recently</time>
                )}
              </li>
            );
          })}
        </ol>
      ) : (
        <div className="chart-empty">No order activity recorded for this range.</div>
      )}
    </section>
  );
}
