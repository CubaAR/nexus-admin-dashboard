import { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { useUiStore } from '../../store/useUiStore';
import { SearchResultsList } from './SearchResultsList';
import { usePopoverDismiss } from './hooks/usePopoverDismiss';
import { useWorkspaceSearch } from './hooks/useWorkspaceSearch';

export function GlobalSearch() {
  const open = useUiStore((s) => s.activeHeaderMenu === 'search');
  const toggleHeaderMenu = useUiStore((s) => s.toggleHeaderMenu);
  const closeHeaderMenu = useUiStore((s) => s.closeHeaderMenu);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);
  const triggerRef = useRef(null);
  const search = useWorkspaceSearch();

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    function onOpenSearch() {
      if (!open) toggleHeaderMenu('search');
      else inputRef.current?.focus();
    }
    window.addEventListener('nexus:open-search', onOpenSearch);
    return () => window.removeEventListener('nexus:open-search', onOpenSearch);
  }, [open, toggleHeaderMenu]);

  usePopoverDismiss(open, wrapperRef, triggerRef, closeHeaderMenu);

  function clearAndFocus() {
    search.clear();
    inputRef.current?.focus();
  }

  return (
    <div className="global-search-wrap" ref={wrapperRef}>
      <button
        ref={triggerRef}
        type="button"
        className="search-button transition-all duration-150 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
        aria-label="Search products, customers, and orders"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => toggleHeaderMenu('search')}
      >
        <Search size={16} />
        <span>Search anything...</span>
        <kbd>Ctrl K</kbd>
      </button>
      {open && (
        <div className="popover global-search-popover animate-page-enter">
          <div className="global-search-field">
            <Search size={16} />
            <input
              ref={inputRef}
              value={search.query}
              onChange={(event) => search.setQuery(event.target.value)}
              onKeyDown={search.handleKeyDown}
              placeholder="Products, customers, orders..."
              aria-label="Search products, customers, and orders"
              role="combobox"
              aria-expanded={Boolean(search.debounced && search.results.length)}
              aria-controls="workspace-search-results"
              aria-activedescendant={
                search.results[search.activeIndex]
                  ? `search-result-${search.results[search.activeIndex].id}`
                  : undefined
              }
            />
            {search.debounced && <kbd>ESC</kbd>}
            <button
              type="button"
              aria-label="Clear search"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60"
              onClick={clearAndFocus}
            >
              <X size={14} />
            </button>
          </div>
          <SearchResultsList search={search} onClearAndFocus={clearAndFocus} />
          <div className="search-footer">
            <span>↑ ↓ navigate</span>
            <span>Enter open</span>
            <span>Esc close</span>
          </div>
        </div>
      )}
    </div>
  );
}
