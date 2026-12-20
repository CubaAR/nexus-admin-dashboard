import { Search } from 'lucide-react';

const STATUSES = [
  'All statuses',
  'Paid',
  'Pending',
  'Refunded',
  'Delivered',
  'Processing',
  'Shipped',
  'Cancelled',
];

export function RecentOrdersTools({ search, status, onSearch, onStatus }) {
  return (
    <div className="table-tools">
      <label className="order-search">
        <Search size={15} />
        <input
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search orders or customers"
          aria-label="Search orders by order ID or customer"
        />
      </label>
      <label className="sr-only" htmlFor="order-status-filter">
        Filter orders by status
      </label>
      <select
        id="order-status-filter"
        className="status-filter"
        value={status}
        onChange={(e) => onStatus(e.target.value)}
      >
        {STATUSES.map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
    </div>
  );
}
