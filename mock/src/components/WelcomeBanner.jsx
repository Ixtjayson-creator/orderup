import React from 'react';

export default function WelcomeBanner({ onNewOrder, onNewCompany }) {
  return (
    <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-space-lg bg-surface-container-lowest p-space-xl rounded-xl shadow-sm relative overflow-hidden">
      <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full bg-gradient-to-br from-primary-fixed/20 via-surface-variant/20 to-transparent blur-3xl pointer-events-none" />

      <div className="flex flex-col gap-1.5 z-10">
        <div className="flex items-center gap-space-sm flex-wrap">
          <span className="font-headline-xl text-headline-xl text-on-surface tracking-tight">
            Welcome, Rayyan
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed font-label-caps text-label-caps uppercase tracking-wider">
            Live System
          </span>
        </div>
        <p className="font-body-md text-body-md text-on-surface-variant max-w-2xl">
          Manage orders, company accounts, and real-time revenue analytics saved
          directly to your local database.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-space-sm z-10">
        <button
          type="button"
          onClick={onNewCompany}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-surface-container text-on-surface font-headline-md text-body-sm hover:bg-surface-container-high transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[18px] text-on-surface">
            domain_add
          </span>
          <span>Add Company</span>
        </button>

        <button
          type="button"
          onClick={onNewOrder}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-on-primary font-headline-md text-body-sm shadow-md shadow-primary/25 hover:bg-primary-container transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">
            add_circle
          </span>
          <span>Add New Order</span>
        </button>
      </div>
    </section>
  );
}
