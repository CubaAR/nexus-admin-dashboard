import { useEffect, useRef } from 'react';
import { ArrowUpRight, Package, Search, ShoppingCart, Users } from 'lucide-react';

export function SearchResultsList({ search, onClearAndFocus }) {
  const listRef = useRef(null);

  useEffect(() => {
    const active = listRef.current?.querySelector('[aria-selected="true"]');
    active?.scrollIntoView({ block: 'nearest' });
  }, [search.activeIndex, search.results]);

  if (!search.debounced) {
    return <p className="search-hint">Start typing to search your workspace.</p>;
  }

  if (search.results.length === 0) {
    return (
      <div className="search-no-results">
        <Search size={18} />
        <strong>No results found</strong>
        <span>Try another name, email, SKU, or order ID.</span>
        <button
          type="button"
          className="transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
          onClick={onClearAndFocus}
        >
          Clear search
        </button>
      </div>
    );
  }

  return (
    <div
      ref={listRef}
      className="global-search-results"
      id="workspace-search-results"
      role="listbox"
      aria-label="Search results"
    >
      {search.groups.map((kind) => {
        const group = search.results.filter((result) => result.kind === kind);
        if (!group.length) return null;
        const GroupIcon = kind === 'Product' ? Package : kind === 'Customer' ? Users : ShoppingCart;
        return (
          <section key={kind} className="search-result-group">
            <h3>
              <GroupIcon size={13} />
              {kind}s
            </h3>
            {group.map((result) => {
              const index = search.results.indexOf(result);
              const isActive = search.activeIndex === index;
              return (
                <button
                  type="button"
                  id={`search-result-${result.id}`}
                  key={`${result.kind}-${result.id}`}
                  role="option"
                  aria-selected={isActive}
                  className={[
                    'search-result transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60',
                    isActive
                      ? 'is-active bg-indigo-50/90 dark:bg-indigo-500/15 ring-1 ring-inset ring-indigo-300/70 dark:ring-indigo-500/40'
                      : 'hover:bg-slate-50/90 dark:hover:bg-zinc-800/50',
                  ].join(' ')}
                  onMouseEnter={() => search.setActiveIndex(index)}
                  onClick={() => search.selectResult(result)}
                >
                  <span className="search-result-icon">
                    <result.icon size={15} />
                  </span>
                  <span className="search-result-copy">
                    <strong>{result.label}</strong>
                    <small>{result.detail}</small>
                  </span>
                  <ArrowUpRight size={14} />
                </button>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}
