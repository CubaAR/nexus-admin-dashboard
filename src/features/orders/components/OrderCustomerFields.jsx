import { OrderPaymentFields } from './OrderPaymentFields';

export function OrderCustomerFields({ customers, form, errors, onSelectCustomer, onChange }) {
  return (
    <div className="product-form-grid">
      {customers.length > 0 && (
        <label className="product-form-field field-wide">
          <span>Existing customer (optional)</span>
          <select value={form.customerId} onChange={(e) => onSelectCustomer(e.target.value)}>
            <option value="">Custom / enter customer details below</option>
            {customers.map((customer) => (
              <option key={customer.dbId ?? customer.id} value={customer.dbId ?? ''}>
                {customer.name} ({customer.email})
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="product-form-field">
        <span>Customer name</span>
        <input
          value={form.customer}
          onChange={(e) => onChange({ customer: e.target.value })}
          placeholder="Customer full name"
        />
        {errors.customer && <small role="alert">{errors.customer}</small>}
      </label>
      <label className="product-form-field">
        <span>Customer email</span>
        <input
          type="email"
          value={form.email}
          onChange={(e) => onChange({ email: e.target.value })}
          placeholder="customer@example.com"
        />
        {errors.email && <small role="alert">{errors.email}</small>}
      </label>
      <label className="product-form-field">
        <span>Phone (optional)</span>
        <input
          type="tel"
          value={form.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          placeholder="+91 98765 43210"
        />
      </label>
      <OrderPaymentFields form={form} errors={errors} onChange={onChange} />
    </div>
  );
}
