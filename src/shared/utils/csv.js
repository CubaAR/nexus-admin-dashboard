const FORMULA_PREFIX = /^[=+\-@\t\r]/;

export function escapeCsv(value) {
  const stringValue = String(value ?? '');
  const safeValue =
    typeof value === 'string' && FORMULA_PREFIX.test(stringValue) ? `'${stringValue}` : stringValue;
  return `"${safeValue.replaceAll('"', '""')}"`;
}

export function serializeCsvRows(rows) {
  return rows.map((row) => row.map(escapeCsv).join(',')).join('\r\n');
}
