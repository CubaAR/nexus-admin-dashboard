import { StatusBadge } from '../../../components/data-display/StatusBadge';
import { getAllowedTransitions } from '../utils/orderManagement';

export function OrderDetailsMeta({ order, updating, onStatusChange }) {
  const allowed = getAllowedTransitions(order.orderStatus);

  return (
    <>
      <div className="order-dialog-status-row">
        <div>
          <span className="dialog-section-label">Order status</span>
          <StatusBadge status={order.orderStatus} />
        </div>
        <label className="order-status-control">
          <span className="dialog-section-label">Update status</span>
          <select
            aria-label={`Update status for order ${order.id}`}
            value={order.orderStatus}
            disabled={allowed.length === 0 || updating}
            onChange={(event) => onStatusChange(event.target.value)}
          >
            <option value={order.orderStatus}>{order.orderStatus}</option>
            {allowed.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
      </div>
      {allowed.length === 0 && (
        <p className="terminal-status-note">
          {order.orderStatus === 'Delivered'
            ? 'This order is complete and can no longer be changed.'
            : 'This order was cancelled and can no longer be changed.'}
        </p>
      )}
      <div className="order-dialog-grid">
        <section className="order-detail-section">
          <h3>Customer</h3>
          <strong>{order.customer}</strong>
          <a href={`mailto:${order.email}`}>{order.email}</a>
          <a href={`tel:${order.phone.replace(/[^+\d]/g, '')}`}>{order.phone}</a>
        </section>
        <section className="order-detail-section">
          <h3>Payment</h3>
          <strong>{order.paymentMethod}</strong>
          <span>
            <StatusBadge status={order.paymentStatus} />
          </span>
        </section>
      </div>
      <section className="order-detail-section shipping-address">
        <h3>Shipping address</h3>
        <p>{order.shippingAddress}</p>
      </section>
    </>
  );
}
