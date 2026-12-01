import React from 'react';
import { formatCurrency, getInitials } from '../api';

export default function CompaniesView({
  companies,
  companySales,
  onNewCompany,
  onDeleteCompany,
}) {
  const salesMap = new Map(companySales.map((s) => [s.id, s]));

  return (
    <section className="flex flex-col bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <div className="p-space-lg flex flex-col sm:flex-row sm:items-center justify-between gap-space-md border-b border-outline-variant/20">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Companies ({companies.length})
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Saved client organizations available in order assignment dropdowns
          </p>
        </div>

        <button
          type="button"
          onClick={onNewCompany}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary font-headline-md text-body-sm hover:bg-primary-container transition-colors self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">
            domain_add
          </span>
          <span>Add Company</span>
        </button>
      </div>

      {companies.length === 0 ? (
        <div className="p-12 text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[24px]">domain</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline-md text-body-md text-on-surface">
              No companies yet
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Add a company to assign orders and track company sales.
            </span>
          </div>
          <button
            type="button"
            onClick={onNewCompany}
            className="mt-1 px-4 py-2 rounded-lg bg-primary text-on-primary font-headline-md text-body-sm hover:bg-primary-container transition-colors"
          >
            + Add Company
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md p-space-lg">
          {companies.map((company) => {
            const stats = salesMap.get(company.id) || {
              totalCount: 0,
              completedCount: 0,
              completedRevenue: 0,
              pendingRevenue: 0,
            };

            return (
              <div
                key={company.id}
                className="p-space-lg rounded-xl border border-outline-variant/30 bg-surface-container-low/40 flex flex-col justify-between gap-space-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed text-on-primary-fixed font-bold text-sm flex items-center justify-center">
                      {getInitials(company.name)}
                    </div>
                    <div>
                      <h3 className="font-headline-md text-body-md text-on-surface">
                        {company.name}
                      </h3>
                      <span className="font-body-sm text-[12px] text-on-surface-variant">
                        {company.tier || 'Enterprise'}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCompany(company.id)}
                    title="Delete company"
                    className="p-1.5 rounded text-on-surface-variant hover:text-error hover:bg-error-container/50"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      delete
                    </span>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-space-sm pt-space-sm border-t border-outline-variant/20">
                  <div>
                    <span className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                      Completed Sales
                    </span>
                    <p className="font-label-numeric text-label-numeric font-bold text-tertiary">
                      {formatCurrency(stats.completedRevenue, 0)}
                    </p>
                  </div>
                  <div>
                    <span className="font-label-caps text-[10px] text-on-surface-variant uppercase">
                      Potential
                    </span>
                    <p className="font-label-numeric text-label-numeric font-bold text-on-surface">
                      {formatCurrency(stats.pendingRevenue, 0)}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
