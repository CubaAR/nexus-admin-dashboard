import { useEffect, useState } from 'react';

const ROW_BASE_CLASSES = [
  'transition-colors',
  'duration-150',
  'hover:bg-slate-50/90',
  'dark:hover:bg-zinc-800/50',
  'focus-visible:outline-none',
  'focus-visible:ring-2',
  'focus-visible:ring-indigo-500/60',
];

const ROW_ACTIVE_CLASSES = [
  'bg-indigo-50/80',
  'dark:bg-indigo-500/15',
  'ring-1',
  'ring-inset',
  'ring-indigo-500/40',
];

function isEditableElement(target) {
  if (!(target instanceof Element)) return false;
  const tag = target.tagName;
  return (
    tag === 'INPUT' ||
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    target.hasAttribute('contenteditable') ||
    Boolean(target.closest('[contenteditable="true"]'))
  );
}

function isInteractiveControl(target) {
  return (
    target instanceof Element &&
    Boolean(target.closest('button, a, input, select, textarea, [role="button"]'))
  );
}

export function useTableKeyboardNavigation({
  items,
  containerRef,
  isModalOpen,
  onOpenItem,
  onCloseModal,
}) {
  const [selection, setSelection] = useState({ items, index: -1 });
  const activeIndex = selection.items === items ? selection.index : -1;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const rows = container.querySelectorAll('tbody tr');
    rows.forEach((row, index) => {
      row.classList.add(...ROW_BASE_CLASSES);
      const isActive = index === activeIndex;
      ROW_ACTIVE_CLASSES.forEach((cls) => row.classList.toggle(cls, isActive));
      if (isActive) row.setAttribute('data-kbd-active', 'true');
      else row.removeAttribute('data-kbd-active');
    });
    if (activeIndex >= 0 && rows[activeIndex]) {
      rows[activeIndex].scrollIntoView({ block: 'nearest' });
    }
  }, [activeIndex, containerRef, items]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (document.querySelector('[data-shortcuts-modal="true"], .global-search-popover')) return;

      if (event.key === 'Escape') {
        if (isModalOpen) {
          event.preventDefault();
          onCloseModal?.();
        } else if (activeIndex >= 0) {
          setSelection({ items, index: -1 });
        }
        return;
      }

      if (isEditableElement(event.target) || isModalOpen || !items.length) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;

      const key = event.key.toLowerCase();
      if (key === 'j' && !event.shiftKey) {
        event.preventDefault();
        setSelection((prev) => {
          const cur = prev.items === items ? prev.index : -1;
          return { items, index: cur < 0 ? 0 : Math.min(cur + 1, items.length - 1) };
        });
      } else if (key === 'k' && !event.shiftKey) {
        event.preventDefault();
        setSelection((prev) => {
          const cur = prev.items === items ? prev.index : -1;
          return { items, index: cur <= 0 ? 0 : cur - 1 };
        });
      } else if (event.key === 'Enter' && activeIndex >= 0 && items[activeIndex]) {
        if (isInteractiveControl(event.target)) return;
        event.preventDefault();
        onOpenItem?.(items[activeIndex]);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, isModalOpen, items, onCloseModal, onOpenItem]);

  return { activeIndex };
}
