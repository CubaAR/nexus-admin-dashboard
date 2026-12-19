export function MetricSummary({ label, value, icon, tone = '', ariaLabel }) {
  return (
    <article className="orders-summary-card" aria-label={ariaLabel}>
      <div className="orders-summary-copy">
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
      <span className={`orders-summary-icon ${tone}`}>{icon}</span>
    </article>
  );
}
