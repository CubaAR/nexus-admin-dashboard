import { COLUMNS, PRIORITIES } from '../utils/taskConstants';

const FIELD_CLASS =
  'h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500';
const LABEL_CLASS = 'mb-1.5 block text-sm font-medium text-slate-700 dark:text-zinc-300';
const SELECT_FIELDS = [
  { id: 'task-status-select', name: 'status', label: 'Column', options: COLUMNS },
  {
    id: 'task-priority-select',
    name: 'priority',
    label: 'Priority',
    options: PRIORITIES.map((p) => ({ id: p, label: p })),
  },
];

export function TaskFormFields({ titleInputRef, formValues, formError, onFieldChange }) {
  return (
    <>
      <div>
        <label htmlFor="task-title-input" className={LABEL_CLASS}>
          Task title <span className="text-rose-500">*</span>
        </label>
        <input
          ref={titleInputRef}
          id="task-title-input"
          type="text"
          value={formValues.title}
          onChange={(e) => onFieldChange('title', e.target.value)}
          placeholder="e.g., Restock SKU-4082 before weekend sale"
          className={FIELD_CLASS}
        />
        {formError && (
          <p role="alert" className="mt-1 text-xs font-medium text-rose-600 dark:text-rose-400">
            {formError}
          </p>
        )}
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SELECT_FIELDS.map(({ id, name, label, options }) => (
          <div key={id}>
            <label htmlFor={id} className={LABEL_CLASS}>
              {label}
            </label>
            <select
              id={id}
              value={formValues[name]}
              onChange={(e) => onFieldChange(name, e.target.value)}
              className={FIELD_CLASS}
            >
              {options.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="task-tag-input" className={LABEL_CLASS}>
          SKU / Order tag (optional)
        </label>
        <input
          id="task-tag-input"
          type="text"
          value={formValues.tag}
          onChange={(e) => onFieldChange('tag', e.target.value)}
          placeholder="e.g., SKU-4082 or ORD-9421"
          className={`${FIELD_CLASS} font-mono placeholder:font-sans`}
        />
      </div>
      <div>
        <label htmlFor="task-description-input" className={LABEL_CLASS}>
          Notes (optional)
        </label>
        <textarea
          id="task-description-input"
          rows={3}
          value={formValues.description}
          onChange={(e) => onFieldChange('description', e.target.value)}
          placeholder="Add context, handoff details, or target SLA…"
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 resize-y"
        />
      </div>
    </>
  );
}
