import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { EmptyState } from '../../../components/ui/EmptyState';
import { filterAndSortOrders } from '../utils/orders';
import { RecentOrdersPagination } from './RecentOrdersPagination';
import { RecentOrdersRow } from './RecentOrdersRow';
import { RecentOrdersTableHead } from './RecentOrdersTableHead';
import { RecentOrdersTools } from './RecentOrdersTools';

const PAGE_SIZE = 5;

export function RecentOrdersTable({ orders, className = '' }) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All statuses');
  const [sort, setSort] = useState({ key: 'date', direction: 'desc' });
  const [page, setPage] = useState(0);
  const filtered = useMemo(
    () => filterAndSortOrders(orders, search, status, sort.key, sort.direction),
    [orders, search, sort, status],
  );
  const pageCount = Math.ceil(filtered.length / PAGE_SIZE);
  const pageRows = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  function toggleSort(key) {
    setSort((cur) => ({
      key,
      direction: cur.key === key && cur.direction === 'asc' ? 'desc' : 'asc',
    }));
    setPage(0);
  }

  return (
    <section
      className={`dashboard-card orders-card ${className}`.trim()}
      aria-labelledby="orders-title"
    >
      <div className="orders-heading">
        <div className="card-heading">
          <div>
            <h2 id="orders-title">Recent orders</h2>
            <p>A quick look at your latest activity</p>
          </div>
        </div>
        <Link to="/orders" className="view-all-link">
          View all orders <span>→</span>
        </Link>
      </div>
      <RecentOrdersTools
        search={search}
        status={status}
        onSearch={(v) => {
          setSearch(v);
          setPage(0);
        }}
        onStatus={(v) => {
          setStatus(v);
          setPage(0);
        }}
      />
      <div className="overflow-x-auto border-t border-slate-200 dark:border-zinc-800">
        <table className="w-full border-collapse text-left">
          <RecentOrdersTableHead sort={sort} onSort={toggleSort} />
          <tbody>
            {pageRows.map((order) => (
              <RecentOrdersRow key={order.id} order={order} />
            ))}
          </tbody>
        </table>
      </div>
      {filtered.length === 0 ? (
        <div className="p-4">
          <EmptyState
            variant="filtered"
            activeFilters
            icon={Search}
            title="No orders found"
            description="Try changing your search or status filter."
            onClearFilters={() => {
              setSearch('');
              setStatus('All statuses');
              setPage(0);
            }}
          />
        </div>
      ) : (
        <RecentOrdersPagination
          page={page}
          pageSize={PAGE_SIZE}
          pageCount={pageCount}
          total={filtered.length}
          onPage={setPage}
        />
      )}
    </section>
  );
}
