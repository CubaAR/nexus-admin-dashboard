export function SettingsField({ label, error, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="block text-sm font-medium text-slate-700 dark:text-zinc-300">{label}</span>
      {children}
      {error && (
        <small role="alert" className="block text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </small>
      )}
    </label>
  );
}
