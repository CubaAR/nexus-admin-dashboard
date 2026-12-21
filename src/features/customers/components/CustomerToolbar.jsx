import { RotateCcw, Search } from 'lucide-react';
export function CustomerToolbar({ search, status, since, onSearch, onStatus, onSince, onClear }) {
  return (
    <div className="orders-toolbar">
      <label className="orders-search">
        <Search size={16} />
        <span className="sr-only">Search customers</span>
        <input
          value={search}
          placeholder="Search name, email, customer ID..."
          onChange={(event) => onSearch(event.target.value)}
        />
      </label>
      <label>
        <span className="sr-only">Customer status</span>
        <select
          className="orders-filter-select"
          value={status}
          onChange={(event) => onStatus(event.target.value)}
        >
          <option>All statuses</option>
          <option>Active</option>
          <option>Inactive</option>
        </select>
      </label>
      <label>
        <span className="sr-only">Registration date</span>
        <select
          className="orders-filter-select"
          value={since}
          onChange={(event) => onSince(event.target.value)}
        >
          <option value="all">Any registration</option>
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">Last 12 months</option>
        </select>
      </label>
      <div className="orders-toolbar-actions">
        <button className="orders-clear-button" onClick={onClear}>
          <RotateCcw size={14} />
          Clear filters
        </button>
      </div>
    </div>
  );
}
