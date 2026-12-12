const numberFormatter = new Intl.NumberFormat('en-IN');
const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});
const roundedCurrencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
const compactCurrencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  notation: 'compact',
  maximumFractionDigits: 1,
});

export const currency = {
  format: (value) => roundedCurrencyFormatter.format(value),
};

export const exactCurrency = {
  format: (value) => currencyFormatter.format(value),
};

export const compactCurrency = {
  format: (value) => compactCurrencyFormatter.format(value),
};

export const integerFormat = {
  format: (value) => numberFormatter.format(value),
};

export function toValidDate(value, fallback = null) {
  if (value instanceof Date) {
    return Number.isFinite(value.getTime()) ? value : fallback;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return fallback;
    const parsed = new Date(trimmed);
    return Number.isFinite(parsed.getTime()) ? parsed : fallback;
  }
  if (typeof value === 'number' && Number.isFinite(value)) {
    const parsed = new Date(value);
    return Number.isFinite(parsed.getTime()) ? parsed : fallback;
  }
  return fallback;
}

export function toSafeIsoString(value, fallback = '') {
  const valid = toValidDate(value);
  return valid ? valid.toISOString() : fallback;
}

export function formatDate(date, options, fallback = '—') {
  const valid = toValidDate(date);
  if (!valid) return fallback;
  return new Intl.DateTimeFormat('en-IN', options).format(valid);
}
