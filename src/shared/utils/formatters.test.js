import { describe, expect, it } from 'vitest';
import {
  compactCurrency,
  currency,
  exactCurrency,
  formatDate,
  integerFormat,
  toSafeIsoString,
  toValidDate,
} from './formatters';

describe('formatters', () => {
  it('formats INR currency and integer values consistently', () => {
    expect(currency.format(12500)).toContain('12,500');
    expect(exactCurrency.format(1250.5)).toContain('1,250.50');
    expect(compactCurrency.format(150000)).toMatch(/1\.5|150K|1\.5L/i);
    expect(integerFormat.format(123456)).toBe('1,23,456');
  });

  it('parses valid dates and falls back safely for invalid inputs', () => {
    const valid = toValidDate('2026-04-15T10:30:00.000Z');
    expect(valid).toBeInstanceOf(Date);
    expect(valid?.toISOString()).toBe('2026-04-15T10:30:00.000Z');

    const fallbackDate = new Date('2026-01-01T00:00:00.000Z');
    expect(toValidDate('not-a-date')).toBeNull();
    expect(toValidDate(null, fallbackDate)).toBe(fallbackDate);
    expect(toValidDate(new Date('invalid'), fallbackDate)).toBe(fallbackDate);
  });

  it('converts dates to ISO strings and formatted dates without throwing', () => {
    expect(toSafeIsoString('2026-05-01T08:00:00.000Z')).toBe('2026-05-01T08:00:00.000Z');
    expect(toSafeIsoString('invalid-date', 'N/A')).toBe('N/A');

    expect(formatDate('invalid-date')).toBe('—');
    expect(formatDate(undefined, undefined, 'Unknown')).toBe('Unknown');
    expect(formatDate('2026-05-01T08:00:00.000Z', { year: 'numeric' })).toContain('2026');
  });
});
