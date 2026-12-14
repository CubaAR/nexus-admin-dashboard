import { create } from 'zustand';
import { readSidebarCollapsed, writeSidebarCollapsed } from '../features/navigation/navigation';

export const WORKSPACE_STORAGE_KEY = 'nexus.workspace.mode';
export const THEME_STORAGE_KEY = 'nexus.theme';

export const WORKSPACES = [
  { id: 'studio', name: 'Nexus Studio', env: 'Production' },
  { id: 'sandbox', name: 'Nexus Sandbox', env: 'Staging' },
];

function readWorkspaceMode() {
  try {
    return window.localStorage.getItem(WORKSPACE_STORAGE_KEY) === 'sandbox' ? 'sandbox' : 'studio';
  } catch {
    return 'studio';
  }
}

function writeWorkspaceMode(mode) {
  const next = mode === 'sandbox' ? 'sandbox' : 'studio';
  try {
    window.localStorage.setItem(WORKSPACE_STORAGE_KEY, next);
  } catch {
    // Ignore storage write failures.
  }
  return next;
}

function readInitialTheme() {
  if (typeof document !== 'undefined' && document.documentElement.dataset.theme === 'dark') {
    return 'dark';
  }
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function syncDocumentTheme(theme) {
  const next = theme === 'dark' ? 'dark' : 'light';
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.theme = next;
    document.documentElement.classList.remove('dark');
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // Ignore storage write failures.
  }
  return next;
}

function readInitialMobileViewport() {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(max-width: 1023px)').matches;
}

export const useUiStore = create((set, get) => ({
  sidebarCollapsed: readSidebarCollapsed(),
  mobileNavOpen: false,
  mobileViewport: readInitialMobileViewport(),
  shortcutsOpen: false,
  activeHeaderMenu: null,
  theme: readInitialTheme(),
  toast: null,
  workspaceMode: readWorkspaceMode(),
  readNotificationIds: [],

  toggleSidebarCollapsed: () =>
    set((state) => {
      const next = !state.sidebarCollapsed;
      writeSidebarCollapsed(next);
      return { sidebarCollapsed: next };
    }),

  setMobileNavOpen: (open) => set({ mobileNavOpen: Boolean(open) }),
  openMobileNav: () => set({ mobileNavOpen: true }),
  closeMobileNav: () => set({ mobileNavOpen: false }),

  setMobileViewport: (matches) =>
    set((state) => ({
      mobileViewport: matches,
      mobileNavOpen: matches ? state.mobileNavOpen : false,
    })),

  setShortcutsOpen: (open) => set({ shortcutsOpen: Boolean(open) }),
  toggleShortcutsOpen: () => set((state) => ({ shortcutsOpen: !state.shortcutsOpen })),
  closeShortcuts: () => set({ shortcutsOpen: false }),

  setActiveHeaderMenu: (menu) => set({ activeHeaderMenu: menu }),
  toggleHeaderMenu: (menu) =>
    set((state) => ({ activeHeaderMenu: state.activeHeaderMenu === menu ? null : menu })),
  closeHeaderMenu: () => set({ activeHeaderMenu: null }),

  applyTheme: (nextTheme) => {
    const resolved = syncDocumentTheme(nextTheme);
    set({ theme: resolved });
  },

  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.setAttribute('data-no-transition', '');
      syncDocumentTheme(next);
      window.requestAnimationFrame(() =>
        window.requestAnimationFrame(() => root.removeAttribute('data-no-transition')),
      );
    }
    set({ theme: next });
    return next;
  },

  notify: (message, kind = 'success') =>
    set({ toast: { id: Date.now() + Math.random(), message, kind } }),
  dismissToast: () => set({ toast: null }),

  setWorkspaceMode: (mode) => {
    const next = writeWorkspaceMode(mode);
    set({ workspaceMode: next });
  },

  markNotificationRead: (id) =>
    set((state) => ({
      readNotificationIds: state.readNotificationIds.includes(id)
        ? state.readNotificationIds
        : [...state.readNotificationIds, id],
    })),

  markAllNotificationsRead: (ids) =>
    set((state) => ({
      readNotificationIds: [...new Set([...state.readNotificationIds, ...ids])],
    })),

  resetReadNotifications: () => set({ readNotificationIds: [] }),
}));
