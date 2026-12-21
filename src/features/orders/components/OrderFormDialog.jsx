import { useRef } from 'react';
import { X } from 'lucide-react';
import { useOrderFormState } from '../hooks/useOrderFormState';
import { OrderCustomerFields } from './OrderCustomerFields';
import { OrderLineItemsSection } from './OrderLineItemsSection';
import { OrderTotalsSummary } from './OrderTotalsSummary';

export function OrderFormDialog({
  open,
  customers,
  products,
  submitting = false,
  onClose,
  onCreate,
}) {
  const dialogRef = useRef(null);
  const state = useOrderFormState({
    open,
    dialogRef,
    customers,
    products,
    submitting,
    onClose,
    onCreate,
  });

  return (
    <dialog
      ref={dialogRef}
      className="order-details-dialog product-dialog"
      aria-label="Create order"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) event.currentTarget.close();
      }}
    >
      {open && (
        <form
          className="order-dialog-content"
          onSubmit={(e) => void state.handleSubmit(e)}
          noValidate
        >
          <div className="order-dialog-header">
            <div>
              <span className="dialog-eyebrow">ORDER MANAGEMENT</span>
              <h2>Create order</h2>
              <p>Record a new customer order in your Supabase workspace.</p>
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
          <OrderCustomerFields
            customers={customers}
            form={state.form}
            errors={state.errors}
            onSelectCustomer={state.selectCustomer}
            onChange={(patch) => state.setForm((cur) => ({ ...cur, ...patch }))}
          />
          <OrderLineItemsSection
            items={state.form.items}
            products={products}
            productsByDbId={state.productsByDbId}
            error={state.errors.items}
            onAddItem={state.addItem}
            onSelectProduct={state.selectProductForItem}
            onUpdateItem={state.updateItem}
            onRemoveItem={state.removeItem}
          />
          <OrderTotalsSummary
            subtotal={state.subtotal}
            shipping={state.shipping}
            discount={state.discount}
            total={state.total}
          />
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
              {submitting ? 'Creating…' : 'Create order'}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
