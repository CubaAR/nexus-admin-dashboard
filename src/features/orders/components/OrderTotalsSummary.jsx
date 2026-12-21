import { exactCurrency } from '../../../shared/utils/formatters';

export function OrderTotalsSummary({ subtotal, shipping, discount, total }) {
  return (
    <section className="order-totals" aria-label="Order totals">
      <div>
        <span>Subtotal</span>
        <strong>{exactCurrency.format(subtotal)}</strong>
      </div>
      <div>
        <span>Shipping</span>
        <strong>{shipping === 0 ? 'Free' : exactCurrency.format(shipping)}</strong>
      </div>
      <div>
        <span>Discount</span>
        <strong>{discount ? `−${exactCurrency.format(discount)}` : exactCurrency.format(0)}</strong>
      </div>
      <div className="order-total-row">
        <span>Total</span>
        <strong>{exactCurrency.format(total)}</strong>
      </div>
    </section>
  );
}
