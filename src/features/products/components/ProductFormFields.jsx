export function ProductFormFields({ values, errors }) {
  return (
    <div className="product-form-grid">
      <Field label="Product name" error={errors.name}>
        <input
          name="name"
          defaultValue={values.name}
          placeholder="e.g. Everyday Backpack"
          autoFocus
        />
      </Field>
      <Field label="SKU" error={errors.sku}>
        <input name="sku" defaultValue={values.sku} placeholder="e.g. ACC-104" />
      </Field>
      <Field label="Category" error={errors.category}>
        <input name="category" defaultValue={values.category} placeholder="e.g. Accessories" />
      </Field>
      <Field label="Price (INR)" error={errors.price}>
        <input
          name="price"
          defaultValue={values.price}
          type="number"
          min="0"
          step="0.01"
          placeholder="0.00"
        />
      </Field>
      <Field label="Stock quantity" error={errors.stock}>
        <input
          name="stock"
          defaultValue={values.stock}
          type="number"
          min="0"
          step="1"
          placeholder="0"
        />
      </Field>
      <Field label="Status" error={errors.status}>
        <select name="status" defaultValue={values.status}>
          <option>Active</option>
          <option>Draft</option>
          <option>Archived</option>
        </select>
      </Field>
      <Field label="Image URL (optional)" error={errors.imageUrl}>
        <input
          name="imageUrl"
          defaultValue={values.imageUrl}
          placeholder="https://example.com/image.jpg"
        />
      </Field>
      <Field label="Description" error={errors.description} wide>
        <textarea
          name="description"
          defaultValue={values.description}
          rows={3}
          placeholder="Describe the product..."
        />
      </Field>
    </div>
  );
}

function Field({ label, error, wide = false, children }) {
  return (
    <label className={`product-form-field ${wide ? 'field-wide' : ''}`}>
      <span>{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}
