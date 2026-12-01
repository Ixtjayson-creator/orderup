import React from 'react';
import { formatCurrency } from '../api';

export default function KpiCards({ analytics }) {
  const cards = [
    {
      label: 'Total Orders',
      value: String(analytics.totalOrders),
      icon: 'inventory_2',
      iconBg: 'bg-primary-fixed text-primary',
      chipIcon: 'analytics',
      chipText: `${analytics.dueCount} due soon`,
      chipClass: 'bg-surface-container text-on-surface',
    },
    {
      label: 'Pending Orders',
      value: String(analytics.pendingCount),
      icon: 'pending_actions',
      iconBg: 'bg-secondary-container text-on-secondary-fixed',
      chipIcon: 'schedule',
      chipText: `${analytics.incompleteCount} incomplete`,
      chipClass: 'bg-secondary-container text-on-secondary-fixed',
    },
    {
      label: 'Completed Orders',
      value: String(analytics.completedCount),
      icon: 'task_alt',
      iconBg: 'bg-tertiary-fixed text-tertiary',
      chipIcon: 'check_circle',
      chipText: `${analytics.completionRate}% rate`,
      chipClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    },
    {
      label: 'Revenue Earned',
      value: formatCurrency(analytics.revenueEarned, 0),
      icon: 'payments',
      iconBg: 'bg-primary-fixed text-primary',
      chipIcon: 'verified',
      chipText: 'From completed',
      chipClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    },
    {
      label: 'Potential Revenue',
      value: formatCurrency(analytics.potentialRevenue, 0),
      icon: 'hourglass_top',
      iconBg: 'bg-surface-container-highest text-on-primary-fixed-variant',
      chipIcon: 'hourglass_empty',
      chipText: `${analytics.incompleteCount} open orders`,
      chipClass: 'bg-surface-container-high text-on-surface',
    },
  ];

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-space-md">
      {cards.map((card) => (
        <div
          key={card.label}
          className="flex flex-col justify-between p-space-lg bg-surface-container-lowest rounded-xl shadow-sm hover:shadow-md transition-shadow group"
        >
          <div className="flex items-center justify-between mb-space-md">
            <span className="font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase">
              {card.label}
            </span>
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-105 transition-transform ${card.iconBg}`}
            >
              <span className="material-symbols-outlined text-[20px]">
                {card.icon}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-headline-xl text-headline-xl text-on-surface tracking-tight font-extrabold font-label-numeric">
              {card.value}
            </span>
            <div className="flex items-center gap-1 mt-1 flex-wrap">
              <span
                className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full font-label-caps text-label-caps ${card.chipClass}`}
              >
                <span className="material-symbols-outlined text-[12px]">
                  {card.chipIcon}
                </span>
                {card.chipText}
              </span>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}
