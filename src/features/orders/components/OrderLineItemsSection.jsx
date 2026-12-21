import { Plus } from 'lucide-react';
import { OrderLineItemRow } from './OrderLineItemRow';

export function OrderLineItemsSection({
  items,
  products,
  productsByDbId,
  error,
  onAddItem,
  onSelectProduct,
  onUpdateItem,
  onRemoveItem,
}) {
  return (
    <section className="order-detail-section">
      <div className="orders-panel-heading product-panel-heading">
        <h3>Order items</h3>
        <button type="button" className="orders-clear-button" onClick={onAddItem}>
          <Plus size={14} />
          Add item
        </button>
      </div>
      {error && (
        <p className="auth-alert auth-alert-error" role="alert">
          {error}
        </p>
      )}
      <div className="product-form-grid">
        {items.map((item, index) => (
          <OrderLineItemRow
            key={item.key}
            item={item}
            index={index}
            products={products}
            selectedProduct={item.productId ? productsByDbId.get(item.productId) : null}
            canRemove={items.length > 1}
            onSelectProduct={onSelectProduct}
            onUpdateItem={onUpdateItem}
            onRemoveItem={onRemoveItem}
          />
        ))}
      </div>
    </section>
  );
}
