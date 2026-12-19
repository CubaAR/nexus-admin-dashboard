import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
function Sparkline({ values, positive }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const points = values
    .map((value, index) => {
      const x = values.length <= 1 ? 50 : (index / (values.length - 1)) * 100;
      const y = max === min ? 20 : 36 - ((value - min) / (max - min)) * 31;
      return `${x},${y}`;
    })
    .join(' ');
  return (
    <svg
      className={`stat-sparkline ${positive ? 'spark-positive' : 'spark-negative'}`}
      viewBox="0 0 100 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={points}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
export function StatCard({ title, value, change, icon: Icon, trend, subtitle, className = '' }) {
  const positive = change >= 0;
  const TrendIcon = positive ? ArrowUpRight : ArrowDownRight;
  return (
    <article
      className={`stat-card transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300/80 dark:hover:border-indigo-500/40 hover:shadow-sm ${className}`.trim()}
      aria-label={`${title}: ${value}, ${positive ? 'up' : 'down'} ${Math.abs(change).toFixed(1)} percent ${subtitle}`}
    >
      <div className="stat-topline">
        <span>{title}</span>
        <span className="stat-icon">
          <Icon size={17} strokeWidth={1.8} />
        </span>
      </div>
      <div className="stat-main">
        <strong>{value}</strong>
        <Sparkline values={trend} positive={positive} />
      </div>
      <div className="stat-bottom">
        <span className={`stat-change ${positive ? 'is-positive' : 'is-negative'}`}>
          <TrendIcon size={13} />
          {Math.abs(change).toFixed(1)}%
        </span>
        <span className="stat-context">{subtitle}</span>
      </div>
    </article>
  );
}
