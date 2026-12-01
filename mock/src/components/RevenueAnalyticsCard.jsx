import React from 'react';
import { formatCurrency } from '../api';

const BAR_COLORS = [
  'bg-primary',
  'bg-primary-container',
  'bg-tertiary',
  'bg-secondary',
  'bg-outline',
];

export default function RevenueAnalyticsCard({ analytics }) {
  const topCompanies = analytics.companySales.slice(0, 5);
  const maxCompleted = Math.max(
    1,
    ...topCompanies.map((c) => c.completedRevenue)
  );

  return (
    <div className="lg:col-span-7 flex flex-col justify-between p-space-xl bg-surface-container-lowest rounded-xl shadow-sm">
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-space-sm pb-space-lg">
          <div>
            <span className="font-headline-md text-headline-md text-on-surface">
              Completed Sales by Company
            </span>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              Companies generating the most completed order revenue
            </p>
          </div>

          <span className="px-3 py-1 rounded-lg bg-surface-container-low font-label-caps text-label-caps text-primary self-start sm:self-auto">
            Earned: {formatCurrency(analytics.revenueEarned, 0)}
          </span>
        </div>

        {topCompanies.length === 0 ? (
          <div className="py-12 text-center font-body-sm text-body-sm text-on-surface-variant">
            Add companies and complete orders to rank completed sales.
          </div>
        ) : (
          <div className="flex flex-col gap-space-lg mt-space-sm">
            {topCompanies.map((company, idx) => {
              const pct =
                company.completedRevenue > 0
                  ? Math.max(4, Math.round((company.completedRevenue / maxCompleted) * 100))
                  : 0;
              return (
                <div key={company.id} className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-body-sm">
                    <span className="font-headline-md text-body-md text-on-surface">
                      {company.name}
                    </span>
                    <span className="font-label-numeric text-label-numeric font-bold text-on-surface">
                      {formatCurrency(company.completedRevenue)}
                    </span>
                  </div>
                  <div className="w-full bg-surface-container-low h-3 rounded-full overflow-hidden flex">
                    <div
                      className={`${BAR_COLORS[idx % BAR_COLORS.length]} h-full rounded-full transition-all duration-500`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex justify-between items-center text-[11px] font-label-caps text-on-surface-variant">
                    <span>
                      {company.completedCount} completed order
                      {company.completedCount === 1 ? '' : 's'}
                    </span>
                    <span className="text-secondary font-semibold">
                      Potential: {formatCurrency(company.pendingRevenue, 0)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="mt-space-lg pt-space-md bg-surface-container-low p-space-md rounded-lg flex flex-wrap items-center justify-between gap-space-sm">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-primary text-[20px]">
            speed
          </span>
          <span className="font-body-sm text-body-sm text-on-surface">
            Avg Completed Order:{' '}
            <strong className="font-label-numeric text-on-surface">
              {formatCurrency(analytics.avgCompletedOrder, 0)}
            </strong>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-tertiary text-[20px]">
            verified
          </span>
          <span className="font-body-sm text-body-sm text-on-surface">
            Top Sales:{' '}
            <strong className="text-tertiary">
              {analytics.topSalesCompany
                ? `${analytics.topSalesCompany.name} (${formatCurrency(
                    analytics.topSalesCompany.completedRevenue,
                    0
                  )})`
                : 'None yet'}
            </strong>
          </span>
        </div>
      </div>
    </div>
  );
}
