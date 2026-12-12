import { describe, expect, it } from 'vitest';
import { escapeCsv, serializeCsvRows } from './csv';

describe('csv utilities', () => {
  it('neutralizes spreadsheet formula prefixes with a leading apostrophe', () => {
    expect(escapeCsv('=SUM(A1:A2)')).toBe('"\'=SUM(A1:A2)"');
    expect(escapeCsv('+cmd|calc')).toBe('"\'+cmd|calc"');
    expect(escapeCsv('-1+1')).toBe('"\'-1+1"');
    expect(escapeCsv('@SUM(1,2)')).toBe('"\'@SUM(1,2)"');
    expect(escapeCsv('\tleading-tab')).toBe('"\'\tleading-tab"');
    expect(escapeCsv('\rleading-cr')).toBe('"\'\rleading-cr"');
  });

  it('leaves numeric negatives unprefixed and escapes embedded double quotes', () => {
    expect(escapeCsv(-42)).toBe('"-42"');
    expect(escapeCsv(null)).toBe('""');
    expect(escapeCsv('Acme "Pro" Plan')).toBe('"Acme ""Pro"" Plan"');
  });

  it('serializes rows with CRLF line endings', () => {
    const csv = serializeCsvRows([
      ['Name', 'Formula'],
      ['Alice "A"', '=1+1'],
    ]);
    expect(csv).toBe('"Name","Formula"\r\n"Alice ""A""","\'=1+1"');
  });
});
