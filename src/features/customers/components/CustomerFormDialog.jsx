import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import {
  BLANK_CUSTOMER_FORM,
  buildCustomerPayload,
  validateCustomerForm,
} from '../utils/customerFormHelpers';
import { CustomerFormFields } from './CustomerFormFields';

export function CustomerFormDialog({ open, customers, submitting = false, onClose, onCreate }) {
  const dialogRef = useRef(null);
  const [values, setValues] = useState(BLANK_CUSTOMER_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setValues(BLANK_CUSTOMER_FORM);
      setErrors({});
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    const nextErrors = validateCustomerForm(values, customers);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    const result = await onCreate(buildCustomerPayload(values));
    if (!result?.ok) {
      if (result?.error?.toLowerCase().includes('email')) {
        setErrors({ email: result.error });
      }
      return;
    }
    onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className="order-details-dialog product-dialog"
      aria-label="Add customer"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget && !submitting) event.currentTarget.close();
      }}
    >
      {open && (
        <form className="order-dialog-content" onSubmit={(e) => void handleSubmit(e)} noValidate>
          <div className="order-dialog-header">
            <div>
              <span className="dialog-eyebrow">CUSTOMER DIRECTORY</span>
              <h2>Add customer</h2>
              <p>Create a new customer profile in your Supabase workspace.</p>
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
          <CustomerFormFields
            values={values}
            errors={errors}
            onChange={(patch) => setValues((cur) => ({ ...cur, ...patch }))}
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
              {submitting ? 'Saving…' : 'Add customer'}
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}
