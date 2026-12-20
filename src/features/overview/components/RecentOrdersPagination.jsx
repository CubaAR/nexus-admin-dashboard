export function RecentOrdersPagination({ page, pageSize, pageCount, total, onPage }) {
  return (
    <div className="table-pagination">
      <span>
        Showing{' '}
        <strong>
          {page * pageSize + 1}–{Math.min((page + 1) * pageSize, total)}
        </strong>{' '}
        of <strong>{total}</strong> orders
      </span>
      <div>
        <button
          type="button"
          aria-label="Previous orders page"
          disabled={page === 0}
          onClick={() => onPage(Math.max(0, page - 1))}
        >
          Previous
        </button>
        <button
          type="button"
          aria-label="Next orders page"
          disabled={page + 1 >= pageCount}
          onClick={() => onPage(Math.min(pageCount - 1, page + 1))}
        >
          Next
        </button>
      </div>
    </div>
  );
}
