import { useEffect, useRef } from 'react';
import { Trash2, X } from 'lucide-react';
export function ProductDeleteDialog({ product, deleting = false, onClose, onConfirm }) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) dialog.showModal();
    else if (!product && dialog.open) dialog.close();
  }, [product]);
  return (
    <dialog
      ref={dialogRef}
      className="order-details-dialog confirm-dialog"
      aria-label="Delete product confirmation"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      {product && (
        <div className="order-dialog-content">
          <div className="order-dialog-header">
            <div>
              <span className="dialog-eyebrow">REMOVE PRODUCT</span>
              <h2>Delete {product.name}?</h2>
              <p>This permanently removes the product from your workspace inventory.</p>
            </div>
            <button
              type="button"
              className="dialog-close-button"
              aria-label="Close delete confirmation"
              onClick={() => dialogRef.current?.close()}
            >
              <X size={16} />
            </button>
          </div>
          <div className="product-form-actions">
            <button
              type="button"
              className="orders-clear-button"
              disabled={deleting}
              onClick={() => dialogRef.current?.close()}
            >
              Cancel
            </button>
            <button
              type="button"
              className="delete-confirm-button"
              disabled={deleting}
              onClick={onConfirm}
            >
              <Trash2 size={14} />
              {deleting ? 'Deleting…' : 'Delete product'}
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
