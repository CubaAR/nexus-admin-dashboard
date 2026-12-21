import { Trash2 } from 'lucide-react';
import { exactCurrency } from '../../../shared/utils/formatters';

export function OrderLineItemRow({
  item,
  index,
  products,
  selectedProduct,
  canRemove,
  onSelectProduct,
  onUpdateItem,
  onRemoveItem,
}) {
  return (
    <div className="product-form-field field-wide">
      <div className="product-form-grid">
        {products.length > 0 && (
          <label className="product-form-field field-wide">
            <span>Catalog product (optional)</span>
            <select value={item.productId} onChange={(e) => onSelectProduct(index, e.target.value)}>
              <option value="">Custom item</option>
              {products.map((product) => (
                <option
                  key={product.dbId ?? product.id}
                  value={product.dbId ?? ''}
                  disabled={product.stock <= 0 && product.dbId !== item.productId}
                >
                  {product.name} ({product.sku}) — {exactCurrency.format(product.price)} ·{' '}
                  {product.stock <= 0 ? 'Out of stock' : `${product.stock} in stock`}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="product-form-field">
          <span>Item name</span>
          <input
            value={item.name}
            onChange={(e) => onUpdateItem(index, { name: e.target.value })}
            placeholder="Product name"
          />
        </label>
        <label className="product-form-field">
          <span>SKU</span>
          <input
            value={item.sku}
            onChange={(e) => onUpdateItem(index, { sku: e.target.value })}
            placeholder="e.g. ACC-104"
          />
        </label>
        <label className="product-form-field">
          <span>Category</span>
          <input
            value={item.category}
            onChange={(e) => onUpdateItem(index, { category: e.target.value })}
            placeholder="e.g. Accessories"
          />
        </label>
        <label className="product-form-field">
          <span>Quantity{selectedProduct ? ` (max ${selectedProduct.stock})` : ''}</span>
          <input
            type="number"
            min="1"
            max={selectedProduct ? Math.max(1, selectedProduct.stock) : undefined}
            step="1"
            value={item.quantity}
            onChange={(e) => onUpdateItem(index, { quantity: e.target.value })}
          />
        </label>
        <label className="product-form-field">
          <span>Unit price (INR)</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={item.unitPrice}
            onChange={(e) => onUpdateItem(index, { unitPrice: e.target.value })}
          />
        </label>
        {canRemove && (
          <div className="product-form-field">
            <span>Remove</span>
            <button
              type="button"
              className="orders-clear-button"
              onClick={() => onRemoveItem(index)}
            >
              <Trash2 size={14} />
              Remove
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
