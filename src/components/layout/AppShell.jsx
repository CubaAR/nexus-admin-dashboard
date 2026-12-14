import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { useUiStore } from '../../store/useUiStore';
import { Toast } from '../feedback/Toast';
import { ChordHintToast } from '../ui/ChordHintToast';
import { ShortcutsModal } from '../ui/ShortcutsModal';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { focusMobileMenuButton, useAppShellEffects } from './hooks/useAppShellEffects';

export function AppShell() {
  const theme = useUiStore((s) => s.theme);
  const mobileNavOpen = useUiStore((s) => s.mobileNavOpen);
  const closeMobileNav = useUiStore((s) => s.closeMobileNav);
  const toast = useUiStore((s) => s.toast);
  const dismissToast = useUiStore((s) => s.dismissToast);
  const location = useLocation();
  const { chordPending } = useAppShellEffects();

  function handleCloseMobileNavigation() {
    closeMobileNav();
    focusMobileMenuButton();
  }

  return (
    <div
      className={`${theme === 'dark' ? 'dark' : ''} min-h-dvh flex bg-canvas text-slate-900 dark:text-zinc-100 antialiased`}
    >
      <ScrollRestoration getKey={(loc) => loc.pathname} />
      <Sidebar />
      {mobileNavOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-slate-950/45 backdrop-blur-[1px] transition-opacity lg:hidden"
          aria-label="Close navigation menu"
          onClick={handleCloseMobileNavigation}
        />
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header />
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-6 py-6">
          <div key={location.pathname} className="animate-page-enter">
            <Outlet />
          </div>
        </main>
      </div>
      <ChordHintToast visible={chordPending} />
      <ShortcutsModal />
      {toast && <Toast toast={toast} onDismiss={dismissToast} />}
    </div>
  );
}
