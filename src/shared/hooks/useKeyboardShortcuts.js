import { useCallback, useEffect, useRef, useState } from 'react';

export const CHORD_TARGETS = [
  { key: 'o', label: 'Overview', fallback: '/overview' },
  { key: 'a', label: 'Analytics', fallback: '/analytics' },
  { key: 't', label: 'Tasks', fallback: '/tasks' },
  { key: 'r', label: 'Orders', fallback: '/orders' },
  { key: 'l', label: 'Audit Log', fallback: '/audit-log' },
  { key: 's', label: 'Settings', fallback: '/settings' },
];

function isEditableTarget(target) {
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

function hasBlockingModal() {
  const modals = document.querySelectorAll('dialog[open], [role="dialog"][aria-modal="true"]');
  return Array.from(modals).some((node) => !node.hasAttribute('data-shortcuts-modal'));
}

function resolveChordPath(key, routeItems) {
  const target = CHORD_TARGETS.find((item) => item.key === key);
  if (!target) return null;
  const match = routeItems?.find(
    (item) => item.label?.toLowerCase() === target.label.toLowerCase(),
  );
  return match?.path ?? target.fallback;
}

export function useKeyboardShortcuts({
  routeItems,
  shortcutsOpen,
  onNavigate,
  onToggleShortcuts,
  onCloseShortcuts,
}) {
  const [chordPending, setChordPending] = useState(false);
  const chordRef = useRef(false);
  const timerRef = useRef(null);

  const clearChord = useCallback(() => {
    chordRef.current = false;
    setChordPending(false);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startChord = useCallback(() => {
    clearChord();
    chordRef.current = true;
    setChordPending(true);
    timerRef.current = window.setTimeout(clearChord, 1500);
  }, [clearChord]);

  useEffect(() => () => clearChord(), [clearChord]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        clearChord();
        if (shortcutsOpen) {
          event.preventDefault();
          onCloseShortcuts?.();
        }
        return;
      }

      if (isEditableTarget(event.target) || hasBlockingModal()) return;

      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        clearChord();
        if (shortcutsOpen) onCloseShortcuts?.();
        window.dispatchEvent(new CustomEvent('nexus:open-search'));
        return;
      }

      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target instanceof Element && event.target.closest('.global-search-popover')) return;

      if (event.key === '?') {
        event.preventDefault();
        clearChord();
        onToggleShortcuts?.();
        return;
      }

      if (shortcutsOpen) return;

      if (chordRef.current) {
        clearChord();
        const path = resolveChordPath(event.key.toLowerCase(), routeItems);
        if (path) {
          event.preventDefault();
          onNavigate?.(path);
        }
        return;
      }

      if (event.key.toLowerCase() === 'g' && !event.shiftKey) {
        event.preventDefault();
        startChord();
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    clearChord,
    onCloseShortcuts,
    onNavigate,
    onToggleShortcuts,
    routeItems,
    shortcutsOpen,
    startChord,
  ]);

  return { chordPending };
}
