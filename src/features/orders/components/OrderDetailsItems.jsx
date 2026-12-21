import { exactCurrency } from '../../../shared/utils/formatters';

export function OrderDetailsItems({ items }) {
  return (
    <section className="order-detail-section purchased-items">
      <h3>
        Items purchased <span>{items.reduce((count, item) => count + item.quantity, 0)} items</span>
      </h3>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span className="line-item-thumb">{item.quantity}×</span>
            <span className="line-item-info">
              <strong>{item.name}</strong>
              <small>
                SKU {item.sku} · {exactCurrency.format(item.unitPrice)} each
              </small>
            </span>
            <strong>{exactCurrency.format(item.quantity * item.unitPrice)}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}
