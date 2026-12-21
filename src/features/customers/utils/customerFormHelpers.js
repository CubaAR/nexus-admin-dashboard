export const BLANK_CUSTOMER_FORM = {
  name: '',
  email: '',
  phone: '',
  status: 'Active',
};

export function validateCustomerForm(values, customers) {
  const errors = {};
  if (values.name.trim().length < 2 || values.name.trim().length > 80) {
    errors.name = 'Enter a customer name between 2 and 80 characters';
  }
  const email = values.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Enter a valid email address';
  } else if (customers.some((item) => item.email.trim().toLowerCase() === email.toLowerCase())) {
    errors.email = 'A customer with this email already exists';
  }
  if (!['Active', 'Inactive'].includes(values.status)) {
    errors.status = 'Choose a valid status';
  }
  return errors;
}

export function buildCustomerPayload(values) {
  return {
    id: `CUS-${Date.now().toString().slice(-6)}`,
    name: values.name.trim(),
    email: values.email.trim(),
    phone: values.phone.trim(),
    registeredAt: new Date().toISOString().slice(0, 10),
    status: values.status,
  };
}
