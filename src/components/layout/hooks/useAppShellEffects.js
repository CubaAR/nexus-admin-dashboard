import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { SIDEBAR_COLLAPSE_SHORTCUT, routeItems } from '../../../features/navigation/navigation';
import { useKeyboardShortcuts } from '../../../shared/hooks/useKeyboardShortcuts';
import { useUiStore } from '../../../store/useUiStore';

const DRAWER_MEDIA_QUERY = '(max-width: 1023px)';
const EDITABLE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

export function focusMobileMenuButton() {
  document.getElementById('mobile-menu-toggle')?.focus();
}

export function useAppShellEffects() {
  const navigate = useNavigate();
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen);
  const shortcutsOpen = useUiStore((s) => s.shortcutsOpen);
  const setMobileViewport = useUiStore((s) => s.setMobileViewport);
  const closeMobileNav = useUiStore((s) => s.closeMobileNav);
  const toggleSidebarCollapsed = useUiStore((s) => s.toggleSidebarCollapsed);
  const toggleShortcutsOpen = useUiStore((s) => s.toggleShortcutsOpen);
  const closeShortcuts = useUiStore((s) => s.closeShortcuts);

  const { chordPending } = useKeyboardShortcuts({
    routeItems,
    shortcutsOpen,
    onNavigate: navigate,
    onToggleShortcuts: toggleShortcutsOpen,
    onCloseShortcuts: closeShortcuts,
  });

  useEffect(() => {
    const media = window.matchMedia(DRAWER_MEDIA_QUERY);
    const update = () => setMobileViewport(media.matches);
    update();
    media.addEventListener('change', update);
    return () => media.removeEventListener('change', update);
  }, [setMobileViewport]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && mobileNavOpen) {
        closeMobileNav();
        focusMobileMenuButton();
        return;
      }
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target && (EDITABLE_TAGS.has(target.tagName) || target.isContentEditable)) return;
      if (event.key === SIDEBAR_COLLAPSE_SHORTCUT) {
        event.preventDefault();
        toggleSidebarCollapsed();
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileNavOpen, closeMobileNav, toggleSidebarCollapsed]);

  return { chordPending };
}
