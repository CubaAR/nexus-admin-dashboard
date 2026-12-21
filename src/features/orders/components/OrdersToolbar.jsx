import { Download, RotateCcw, Search } from 'lucide-react';
export function OrdersToolbar({ filters, onChange, onClear, onExport }) {
  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }
  return (
    <div className="orders-toolbar">
      <label className="orders-search">
        <Search size={16} />
        <span className="sr-only">Search order ID, customer, or email</span>
        <input
          value={filters.search}
          onChange={(event) => update('search', event.target.value)}
          placeholder="Search order, customer, email..."
        />
      </label>
      <label>
        <span className="sr-only">Filter order status</span>
        <select
          className="orders-filter-select"
          value={filters.orderStatus}
          onChange={(event) => update('orderStatus', event.target.value)}
        >
          <option>All statuses</option>
          {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="sr-only">Filter payment status</span>
        <select
          className="orders-filter-select"
          value={filters.paymentStatus}
          onChange={(event) => update('paymentStatus', event.target.value)}
        >
          <option>All payments</option>
          {['Paid', 'Pending', 'Refunded'].map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="sr-only">Filter order date</span>
        <select
          className="orders-filter-select"
          value={filters.dateRange}
          onChange={(event) => update('dateRange', event.target.value)}
        >
          <option value="all">All dates</option>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
          <option value="12m">Last 12 months</option>
        </select>
      </label>
      <div className="orders-toolbar-actions">
        <button className="orders-clear-button" onClick={onClear}>
          <RotateCcw size={14} />
          <span>Clear filters</span>
        </button>
        <button className="orders-export-button" onClick={onExport}>
          <Download size={15} />
          <span>Export CSV</span>
        </button>
      </div>
    </div>
  );
}
