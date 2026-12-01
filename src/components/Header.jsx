import React from 'react';

export default function Header({
  onMenuClick,
  searchQuery,
  onSearchChange,
  onNewOrder,
}) {
  return (
    <header className="fixed top-0 left-0 lg:left-64 right-0 h-16 bg-surface/85 backdrop-blur-xl border-b border-outline-variant/30 shadow-[0_1px_8px_rgba(0,0,0,0.03)] z-40 flex items-center justify-between px-space-md lg:px-space-lg gap-space-sm">
      <div className="flex items-center gap-space-sm flex-1 max-w-md">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors"
          aria-label="Open navigation"
        >
          <span className="material-symbols-outlined text-[22px]">menu</span>
        </button>

        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search orders, customers, categories..."
            className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant/50 rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-on-surface-variant/70 focus:outline-none focus:border-primary-container focus:ring-1 focus:ring-primary-container transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-space-md">
        <button
          type="button"
          onClick={onNewOrder}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary-container text-on-primary font-headline-md text-[13px] hover:bg-primary transition-colors shadow-sm"
        >
          <span className="material-symbols-outlined text-[16px]">add</span>
          <span>New Order</span>
        </button>

        <div className="h-6 w-px bg-outline-variant/40 hidden sm:block" />

        <div className="flex items-center gap-space-sm select-none pl-1">
          <div className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed font-headline-md text-[12px] font-bold flex items-center justify-center border border-outline-variant/40">
            R
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="font-headline-md text-[13px] leading-tight text-on-surface font-semibold">
              Rayyan
            </span>
            <span className="font-body-sm text-[11px] leading-tight text-on-surface-variant">
              Operations Lead / Founder
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
