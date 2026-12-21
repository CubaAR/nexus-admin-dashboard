export function CustomerFormFields({ values, errors, onChange }) {
  return (
    <div className="product-form-grid">
      <label className="product-form-field">
        <span>Full name</span>
        <input
          value={values.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="e.g. Meera Krishnan"
          autoFocus
        />
        {errors.name && <small role="alert">{errors.name}</small>}
      </label>
      <label className="product-form-field">
        <span>Email address</span>
        <input
          type="email"
          value={values.email}
          onChange={(e) => onChange({ email: e.target.value })}
          placeholder="meera@example.com"
        />
        {errors.email && <small role="alert">{errors.email}</small>}
      </label>
      <label className="product-form-field">
        <span>Phone (optional)</span>
        <input
          type="tel"
          value={values.phone}
          onChange={(e) => onChange({ phone: e.target.value })}
          placeholder="+91 98765 43210"
        />
      </label>
      <label className="product-form-field">
        <span>Status</span>
        <select value={values.status} onChange={(e) => onChange({ status: e.target.value })}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
        {errors.status && <small role="alert">{errors.status}</small>}
      </label>
    </div>
  );
}
