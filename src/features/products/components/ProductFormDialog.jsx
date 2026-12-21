import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { ProductFormFields } from './ProductFormFields';

export function ProductFormDialog({
  open,
  editing,
  values,
  errors,
  submitting = false,
  onClose,
  onSubmit,
}) {
  const dialogRef = useRef(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="order-details-dialog product-dialog"
      aria-label={editing ? 'Edit product' : 'Add product'}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) event.currentTarget.close();
      }}
    >
      {open && (
        <form className="order-dialog-content" onSubmit={onSubmit} noValidate>
          <div className="order-dialog-header">
            <div>
              <span className="dialog-eyebrow">PRODUCT CATALOG</span>
              <h2>{editing ? 'Edit product' : 'Add product'}</h2>
              <p>Update your workspace catalog in Supabase.</p>
            </div>
            <button
              type="button"
              className="dialog-close-button"
              aria-label="Close form"
              disabled={submitting}
              onClick={() => dialogRef.current?.close()}
            >
              <X size={16} />
            </button>
          </div>
          <ProductFormFields values={values} errors={errors} />
          <div className="product-form-actions">
            <button
              type="button"
              className="orders-clear-button"
              disabled={submitting}
              onClick={() => dialogRef.current?.close()}
            >
              Cancel
            </button>
            <button className="orders-export-button" disabled={submitting}>
              {submitting ? 'Saving…' : editing ? 'Save changes' : 'Add product'}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
