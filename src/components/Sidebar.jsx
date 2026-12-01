import React from 'react';

export default function Sidebar({
  activeTab,
  onSelectTab,
  counts,
  mobileOpen,
  onClose,
  storageMode = 'file',
}) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'grid_view' },
    {
      id: 'all-orders',
      label: 'All Orders',
      icon: 'assignment',
      badge: counts.totalOrders,
      badgeClass: 'bg-surface-container text-on-surface',
    },
    {
      id: 'pending-orders',
      label: 'Pending Orders',
      icon: 'schedule',
      badge: counts.pendingCount,
      badgeClass: 'bg-secondary-container text-on-secondary-fixed',
    },
    {
      id: 'due-orders',
      label: 'Due Orders',
      icon: 'error_outline',
      badge: counts.dueCount,
      badgeClass: 'bg-error-container text-on-error-container',
    },
    {
      id: 'completed-orders',
      label: 'Completed Orders',
      icon: 'check_circle',
      badge: counts.completedCount,
      badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    },
    {
      id: 'customers',
      label: 'Customers',
      icon: 'group',
      badge: counts.customersCount,
      badgeClass: 'bg-surface-container text-on-surface',
    },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-on-surface/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed left-0 top-0 h-full w-64 bg-surface-container-lowest z-50 flex flex-col justify-between border-r border-outline-variant/30 shadow-[0_1px_8px_rgba(0,0,0,0.03)] transition-transform duration-150 lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col">
          <div className="h-16 px-space-md flex items-center justify-between border-b border-outline-variant/20">
            <div className="flex items-center gap-space-sm">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-sm">
                <svg
                  className="w-5 h-5 text-on-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 7.5L12 3L20 7.5V16.5L12 21L4 16.5V7.5Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 12L20 7.5M12 12V21M12 12L4 7.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-headline-md text-[16px] font-bold text-on-surface tracking-tight">
                OrderUp
              </span>
            </div>
          </div>

          <div className="px-space-md py-space-sm">
            <span className="font-label-caps text-label-caps text-on-surface-variant uppercase tracking-wider px-space-xs">
              Operations
            </span>
          </div>

          <nav className="flex flex-col gap-1 px-space-sm">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => {
                    onSelectTab(item.id);
                    onClose();
                  }}
                  className={
                    isActive
                      ? 'w-full flex items-center justify-between px-space-sm py-2 rounded-lg transition-colors bg-primary-container text-on-primary font-headline-md text-left'
                      : 'w-full flex items-center justify-between px-space-sm py-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface transition-colors text-left'
                  }
                >
                  <div className="flex items-center gap-space-sm">
                    <span className="material-symbols-outlined text-[20px]">
                      {item.icon}
                    </span>
                    <span className="font-body-md text-body-md">
                      {item.label}
                    </span>
                  </div>
                  {item.badge !== undefined && (
                    <span
                      className={`px-2 py-0.5 rounded-full font-label-numeric text-label-numeric ${
                        isActive
                          ? 'bg-white/20 text-on-primary'
                          : item.badgeClass
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-space-md p-space-sm border-t border-outline-variant/20">
          <div className="p-space-sm bg-surface-container-low rounded-lg border border-outline-variant/30">
            <div className="flex items-center justify-between mb-1">
              <span className="font-body-sm text-body-sm text-on-surface font-semibold">
                {storageMode === 'browser' ? 'Browser Storage' : 'Local File DB'}
              </span>
              <span className="inline-flex items-center gap-1 font-label-caps text-[10px] text-tertiary">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
                Active
              </span>
            </div>
            <p className="font-label-numeric text-[11px] text-on-surface-variant">
              {storageMode === 'browser' ? 'localStorage (Static)' : 'data/db.json'}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
