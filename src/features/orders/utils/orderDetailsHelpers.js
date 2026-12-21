import { toValidDate } from '../../../shared/utils/formatters';

const LIFECYCLE = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export function buildOrderTimeline(order) {
  if (!order) return [];
  if (order.orderStatus === 'Cancelled') {
    return order.statusHistory.map((event) => {
      const rawAt = event?.at ?? event?.timestamp ?? event?.changedAt ?? event?.date;
      return {
        ...event,
        at: toValidDate(rawAt)?.toISOString() ?? null,
        state: event.status === 'Cancelled' ? 'cancelled' : 'completed',
      };
    });
  }
  return LIFECYCLE.map((status) => {
    const event = order.statusHistory.find((entry) => entry.status === status);
    const rawAt = event?.at ?? event?.timestamp ?? event?.changedAt ?? event?.date;
    const current = status === order.orderStatus;
    return {
      status,
      at: toValidDate(rawAt)?.toISOString() ?? null,
      state: current ? 'current' : event ? 'completed' : 'upcoming',
    };
  });
}
