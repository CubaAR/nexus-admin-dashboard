import { PAYMENT_METHODS } from '../utils/orderFormHelpers';

export function OrderPaymentFields({ form, errors, onChange }) {
  return (
    <>
      <label className="product-form-field">
        <span>Payment method</span>
        <select
          value={form.paymentMethod}
          onChange={(e) => onChange({ paymentMethod: e.target.value })}
        >
          {PAYMENT_METHODS.map((method) => (
            <option key={method} value={method}>
              {method}
            </option>
          ))}
        </select>
      </label>
      <label className="product-form-field">
        <span>Payment status</span>
        <select
          value={form.paymentStatus}
          onChange={(e) => onChange({ paymentStatus: e.target.value })}
        >
          <option value="Paid">Paid</option>
          <option value="Pending">Pending</option>
          <option value="Refunded">Refunded</option>
        </select>
      </label>
      <label className="product-form-field">
        <span>Initial order status</span>
        <select
          value={form.orderStatus}
          onChange={(e) => onChange({ orderStatus: e.target.value })}
        >
          <option value="Pending">Pending</option>
          <option value="Processing">Processing</option>
          <option value="Shipped">Shipped</option>
          <option value="Delivered">Delivered</option>
        </select>
      </label>
      <label className="product-form-field">
        <span>Shipping (INR)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={form.shipping}
          onChange={(e) => onChange({ shipping: e.target.value })}
        />
        {errors.shipping && <small role="alert">{errors.shipping}</small>}
      </label>
      <label className="product-form-field">
        <span>Discount (INR)</span>
        <input
          type="number"
          min="0"
          step="0.01"
          value={form.discount}
          onChange={(e) => onChange({ discount: e.target.value })}
        />
        {errors.discount && <small role="alert">{errors.discount}</small>}
      </label>
      <label className="product-form-field field-wide">
        <span>Shipping address</span>
        <textarea
          rows={2}
          value={form.shippingAddress}
          onChange={(e) => onChange({ shippingAddress: e.target.value })}
          placeholder="Street, city, state, postal code"
        />
        {errors.shippingAddress && <small role="alert">{errors.shippingAddress}</small>}
      </label>
    </>
  );
}
