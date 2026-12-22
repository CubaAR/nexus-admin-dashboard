export function RevenueAovHeader({ rangeLabel }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <h2
          id="revenue-aov-title"
          className="text-base font-semibold text-slate-900 dark:text-zinc-100"
        >
          Revenue & AOV trend
        </h2>
        <p className="mt-0.5 text-sm text-slate-500 dark:text-zinc-400">
          Net revenue against average order value · {rangeLabel.toLowerCase()}
        </p>
      </div>
      <div className="flex items-center gap-3 text-xs text-slate-600 dark:text-zinc-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-indigo-500" />
          Net revenue
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-3 rounded-full bg-emerald-500" />
          AOV
        </span>
      </div>
    </div>
  );
}
