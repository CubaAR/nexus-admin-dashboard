import { Shield } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';

export function ProfileRoleSelector() {
  const role = useAuthStore((s) => s.role);
  const roles = useAuthStore((s) => s.roles);
  const setRole = useAuthStore((s) => s.setRole);

  return (
    <div className="my-1.5 border-y border-slate-200/80 py-2 dark:border-slate-700/80">
      <div className="mb-1.5 flex items-center gap-1.5 px-1 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        <Shield size={12} aria-hidden="true" />
        <span>Workspace Role</span>
      </div>
      <div className="grid grid-cols-3 gap-1" role="group" aria-label="Workspace role">
        {roles.map((option) => {
          const active = role === option;
          return (
            <button
              key={option}
              type="button"
              role="menuitemradio"
              aria-checked={active}
              onClick={() => setRole(option)}
              className={`rounded-md px-2 py-1 text-center text-xs font-medium transition-colors ${
                active
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}
