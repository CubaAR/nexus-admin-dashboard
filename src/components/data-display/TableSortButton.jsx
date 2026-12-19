import { ArrowUpDown } from 'lucide-react';
export function TableSortButton({ label, onClick }) {
  return (
    <button
      className="table-sort-button"
      type="button"
      onClick={onClick}
      aria-label={`Sort by ${label}`}
    >
      {label}
      <ArrowUpDown size={12} aria-hidden="true" />
    </button>
  );
}
