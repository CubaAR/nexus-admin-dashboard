import { currency, formatDate } from '../../../shared/utils/formatters';

export function CustomerOrderHistory({ orders }) {
  if (!orders.length) {
    return <p className="management-empty-note">No orders recorded for this customer yet.</p>;
  }

  return (
    <div className="customer-order-list">
      {orders.map((order) => (
        <div key={order.id}>
          <span>
            <strong>{order.id}</strong>
            <small>
              {formatDate(order.date, { day: 'numeric', month: 'short', year: 'numeric' })}
            </small>
          </span>
          <span
            className={`management-badge ${order.orderStatus === 'Delivered' ? 'badge-active' : 'badge-neutral'}`}
          >
            {order.orderStatus}
          </span>
          <strong>{currency.format(order.amount)}</strong>
        </div>
      ))}
    </div>
  );
}
