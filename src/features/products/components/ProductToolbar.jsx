import { RotateCcw, Search } from 'lucide-react';
export function ProductToolbar({
  query,
  category,
  status,
  lowOnly,
  categories,
  onQueryChange,
  onCategoryChange,
  onStatusChange,
  onLowOnlyChange,
  onClear,
}) {
  return (
    <div className="orders-toolbar product-toolbar">
      <label className="orders-search">
        <Search size={16} />
        <span className="sr-only">Search products</span>
        <input
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search product name or SKU..."
        />
      </label>
      <label>
        <span className="sr-only">Filter category</span>
        <select
          className="orders-filter-select"
          value={category}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option>All categories</option>
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label>
        <span className="sr-only">Filter status</span>
        <select
          className="orders-filter-select"
          value={status}
          onChange={(event) => onStatusChange(event.target.value)}
        >
          <option>All statuses</option>
          {['Active', 'Draft', 'Archived'].map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </label>
      <label className="low-stock-toggle">
        <input
          type="checkbox"
          checked={lowOnly}
          onChange={(event) => onLowOnlyChange(event.target.checked)}
        />
        Low stock
      </label>
      <button className="orders-clear-button" onClick={onClear}>
        <RotateCcw size={14} />
        Clear filters
      </button>
    </div>
  );
}
