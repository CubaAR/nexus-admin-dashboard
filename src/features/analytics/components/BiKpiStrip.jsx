import { BadgeDollarSign, CheckCircle2, Repeat2, WalletCards } from 'lucide-react';
import { currency, exactCurrency, integerFormat } from '../../../shared/utils/formatters';
import { BiDeltaBadge } from './BiDeltaBadge';

export function BiKpiStrip({ kpis }) {
  const cards = [
    {
      title: 'Net Revenue',
      value: currency.format(kpis.netRevenue),
      icon: BadgeDollarSign,
      accent: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
      badge: <BiDeltaBadge value={kpis.netRevenueChange} />,
      context: `Excl. cancelled · ${integerFormat.format(kpis.activeOrdersCount)} orders`,
    },
    {
      title: 'Repeat Customer Rate',
      value: `${kpis.repeatCustomerRate.toFixed(1)}%`,
      icon: Repeat2,
      accent: 'bg-violet-50 text-violet-600 dark:bg-violet-950/60 dark:text-violet-400',
      badge: (
        <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-zinc-800 px-2 py-0.5 text-xs font-medium text-slate-600 dark:text-zinc-300 tabular-nums">
          {integerFormat.format(kpis.repeatCustomerCount)} /{' '}
          {integerFormat.format(kpis.totalCustomersCount)}
        </span>
      ),
      context: 'Customers with > 1 order',
    },
    {
      title: 'Average Order Value',
      value: exactCurrency.format(kpis.aov),
      icon: WalletCards,
      accent: 'bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400',
      badge: <BiDeltaBadge value={kpis.aovChange} />,
      context: 'Net revenue per active order',
    },
    {
      title: 'Fulfillment Completion',
      value: `${kpis.fulfillmentRate.toFixed(1)}%`,
      icon: CheckCircle2,
      accent: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400',
      badge: <BiDeltaBadge value={kpis.fulfillmentRateDelta} unit=" pts" />,
      context: `${integerFormat.format(kpis.deliveredCount)} of ${integerFormat.format(kpis.totalOrdersCount)} delivered`,
    },
  ];

  return (
    <section
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
      aria-label="Business intelligence key performance indicators"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <article
            key={card.title}
            className="rounded-xl border border-slate-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-5 shadow-2xs transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-slate-500 dark:text-zinc-400">
                {card.title}
              </span>
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-lg ${card.accent}`}
                aria-hidden="true"
              >
                <Icon size={16} strokeWidth={1.9} />
              </span>
            </div>
            <div className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100 tabular-nums">
              {card.value}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {card.badge}
              <span className="text-xs text-slate-500 dark:text-zinc-400 truncate">
                {card.context}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
