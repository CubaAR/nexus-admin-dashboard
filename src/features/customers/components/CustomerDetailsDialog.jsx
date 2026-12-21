import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { currency, formatDate } from '../../../shared/utils/formatters';
import { getCustomerInitials } from '../utils/customerDisplay';
import { CustomerOrderHistory } from './CustomerOrderHistory';

export function CustomerDetailsDialog({ customer, orders, total, onClose }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (customer && !dialog.open) dialog.showModal();
    else if (!customer && dialog.open) dialog.close();
  }, [customer]);

  return (
    <dialog
      ref={dialogRef}
      className="order-details-dialog customer-dialog"
      aria-label="Customer profile"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {customer && (
        <div className="order-dialog-content">
          <div className="order-dialog-header">
            <div>
              <span className="dialog-eyebrow">CUSTOMER PROFILE</span>
              <h2>{customer.name}</h2>
              <p>
                {customer.id} · Registered{' '}
                {formatDate(new Date(`${customer.registeredAt}T00:00:00`), {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                })}
              </p>
            </div>
            <button
              type="button"
              className="dialog-close-button"
              aria-label="Close customer details"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={16} />
            </button>
          </div>
          <div className="customer-profile-summary">
            <span className="customer-avatar customer-avatar-large">
              {getCustomerInitials(customer.name)}
            </span>
            <div>
              <strong>{customer.email}</strong>
              <span
                className={`management-badge ${customer.status === 'Active' ? 'badge-active' : 'badge-inactive'}`}
              >
                {customer.status}
              </span>
            </div>
          </div>
          <div className="customer-breakdown">
            <div>
              <small>Total orders</small>
              <strong>{orders.length}</strong>
            </div>
            <div>
              <small>Lifetime spending</small>
              <strong>{currency.format(total)}</strong>
            </div>
            <div>
              <small>Average order</small>
              <strong>{currency.format(orders.length ? total / orders.length : 0)}</strong>
            </div>
          </div>
          <h3 className="history-heading">Order history summary</h3>
          <CustomerOrderHistory orders={orders} />
        </div>
      )}
    </dialog>
  );
}
