import { Moon, Sun } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useUiStore } from '../../store/useUiStore';
import { GlobalSearch } from './GlobalSearch';
import { NotificationsMenu } from './NotificationsMenu';
import { ProfileMenu } from './ProfileMenu';

export function HeaderActions() {
  const isDark = useUiStore((s) => s.theme === 'dark');
  const toggleThemeAndSave = useAuthStore((s) => s.toggleThemeAndSave);

  return (
    <div className="flex shrink-0 items-center gap-2">
      <GlobalSearch />
      <button
        type="button"
        onClick={toggleThemeAndSave}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-card text-slate-600 transition-colors hover:bg-black/[0.04] hover:text-slate-900 dark:text-zinc-300 dark:hover:bg-white/[0.06] dark:hover:text-zinc-100"
      >
        {isDark ? <Sun size={16} /> : <Moon size={16} />}
      </button>
      <NotificationsMenu />
      <ProfileMenu />
    </div>
  );
}
