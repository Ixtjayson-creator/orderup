import React from 'react';
import { formatCurrency, getInitials } from '../api';

export default function CustomersView({
  customers,
  customerSales,
  onNewCustomer,
  onDeleteCustomer,
}) {
  const salesMap = new Map(customerSales.map((s) => [s.id, s]));

  return (
    <section className="flex flex-col bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <div className="p-space-lg flex flex-col sm:flex-row sm:items-center justify-between gap-space-md border-b border-outline-variant/20">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface">
            Customers ({customers.length})
          </h2>
          <p className="font-body-sm text-body-sm text-on-surface-variant">
            Saved customers available in order assignment dropdowns
          </p>
        </div>

        <button
          type="button"
          onClick={onNewCustomer}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary font-headline-md text-body-sm hover:bg-primary-container transition-colors self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">
            add_circle
          </span>
          <span>New Customer &amp; Order</span>
        </button>
      </div>

      {customers.length === 0 ? (
        <div className="p-12 text-center flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[24px]">group</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline-md text-body-md text-on-surface">
              No customers yet
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Add a customer to assign orders and track customer sales.
            </span>
          </div>
          <button
            type="button"
            onClick={onNewCustomer}
            className="mt-1 px-4 py-2 rounded-lg bg-primary text-on-primary font-headline-md text-body-sm hover:bg-primary-container transition-colors"
          >
            + New Customer &amp; Order
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-md p-space-lg">
          {customers.map((customer) => {
            const stats = salesMap.get(customer.id) || {
              totalCount: 0,
              completedCount: 0,
              completedRevenue: 0,
              pendingRevenue: 0,
            };

            return (
              <div
                key={customer.id}
                className="p-space-lg rounded-xl border border-outline-variant/30 bg-surface-container-low/40 flex flex-col justify-between gap-space-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-fixed text-on-primary-fixed font-bold text-sm flex items-center justify-center shrink-0">
                      {getInitials(customer.name)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-headline-md text-body-md text-on-surface truncate">
                        {customer.name}
                      </h3>
                      <span className="font-body-sm text-[12px] text-on-surface-variant">
                        {customer.segment || 'Regular'}
                        {customer.contact ? ` · ${customer.contact}` : ''}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteCustomer(customer.id)}
                    title="Delete customer"
                    className="p-1.5 rounded text-on-surface-variant hover:text-error hover:bg-error-container/50 shrink-0"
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
