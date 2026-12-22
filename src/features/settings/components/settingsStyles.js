export function inputClassName(hasError) {
  return [
    'w-full h-10 px-3 rounded-lg border text-sm bg-white dark:bg-zinc-950 text-slate-900 dark:text-zinc-100',
    'placeholder:text-slate-400 dark:placeholder:text-zinc-500',
    'focus:outline-none focus:ring-2 transition-colors',
    hasError
      ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20 dark:border-rose-500/70'
      : 'border-slate-200 dark:border-zinc-800 focus:border-indigo-500 focus:ring-indigo-500/20',
  ].join(' ');
}
