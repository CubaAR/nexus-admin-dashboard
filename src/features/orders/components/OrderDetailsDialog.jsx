import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { formatDate } from '../../../shared/utils/formatters';
import { buildOrderTimeline } from '../utils/orderDetailsHelpers';
import { OrderDetailsItems } from './OrderDetailsItems';
import { OrderDetailsMeta } from './OrderDetailsMeta';
import { OrderDetailsTimeline } from './OrderDetailsTimeline';
import { OrderTotalsSummary } from './OrderTotalsSummary';

export function OrderDetailsDialog({ order, updating = false, onClose, onStatusChange }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (order && !dialog.open) dialog.showModal();
    else if (!order && dialog.open) dialog.close();
  }, [order]);

  const timeline = buildOrderTimeline(order);

  return (
    <dialog
      ref={dialogRef}
      className="order-details-dialog"
      aria-labelledby="order-details-heading"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {order && (
        <div className="order-dialog-content">
          <header className="order-dialog-header">
            <div>
              <span className="dialog-eyebrow">ORDER DETAILS</span>
              <h2 id="order-details-heading">{order.id}</h2>
              <p>
                Placed {formatDate(order.date, { month: 'long', day: 'numeric', year: 'numeric' })}
              </p>
            </div>
            <button
              className="dialog-close-button"
              onClick={onClose}
              aria-label="Close order details"
            >
              <X size={18} />
            </button>
          </header>
          <OrderDetailsMeta order={order} updating={updating} onStatusChange={onStatusChange} />
          <OrderDetailsItems items={order.items} />
          <OrderTotalsSummary
            subtotal={order.subtotal}
            shipping={order.shipping}
            discount={order.discount}
            total={order.amount}
          />
          <OrderDetailsTimeline timeline={timeline} />
        </div>
      )}
    </dialog>
  );
}
