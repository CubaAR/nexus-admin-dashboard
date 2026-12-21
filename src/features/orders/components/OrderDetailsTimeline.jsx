import { formatDate } from '../../../shared/utils/formatters';

const STATE_LABELS = {
  current: 'Current',
  completed: 'Completed',
  cancelled: 'Cancelled',
  upcoming: 'Upcoming',
};

export function OrderDetailsTimeline({ timeline }) {
  return (
    <section className="order-detail-section status-history" aria-label="Order status timeline">
      <h3>Status history</h3>
      <ol>
        {timeline.map((event) => (
          <li key={`${event.status}-${event.at ?? 'upcoming'}`}>
            <span className={`history-dot history-${event.state}`} aria-hidden="true" />
            <span>
              <strong>
                {event.status} · {STATE_LABELS[event.state] ?? 'Upcoming'}
              </strong>
              {event.at ? (
                <time dateTime={event.at}>
                  {formatDate(event.at, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </time>
              ) : (
                <small>Not yet reached</small>
              )}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
