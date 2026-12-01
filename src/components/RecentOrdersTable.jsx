import React, { useMemo, useState } from 'react';
import { formatCurrency, getInitials } from '../api';

const STATUS_STYLES = {
  Processing: {
    pill: 'bg-primary-fixed text-on-primary-fixed',
    dot: 'bg-primary',
  },
  'Due Soon': {
    pill: 'bg-error-container text-on-error-container',
    dot: 'bg-error',
  },
  Completed: {
    pill: 'bg-tertiary-fixed text-on-tertiary-fixed',
    dot: 'bg-tertiary',
  },
  Pending: {
    pill: 'bg-secondary-container text-on-secondary-fixed',
    dot: 'bg-secondary',
  },
};

const PAGE_SIZE = 10;

export default function RecentOrdersTable({
  title,
  subtitle,
  orders,
  customerMap,
  onToggleComplete,
  onEditOrder,
  onDeleteOrder,
  onNewOrder,
  onViewAll,
  isDashboardPreview = false,
}) {
  const [localFilter, setLocalFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [page, setPage] = useState(1);

  const categories = useMemo(() => {
    const set = new Set(orders.map((o) => o.category).filter(Boolean));
    return ['All', ...Array.from(set)];
  }, [orders]);

  const filtered = useMemo(() => {
    const q = localFilter.trim().toLowerCase();
    return orders.filter((o) => {
      if (categoryFilter !== 'All' && o.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const customerName = customerMap.get(o.customerId)?.name || 'Unassigned';
      return (
        o.name.toLowerCase().includes(q) ||
        (o.description || '').toLowerCase().includes(q) ||
        (o.orderCode || '').toLowerCase().includes(q) ||
        customerName.toLowerCase().includes(q) ||
        (o.category || '').toLowerCase().includes(q)
      );
    });
  }, [orders, localFilter, categoryFilter, customerMap]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleOrders = isDashboardPreview
    ? filtered.slice(0, 6)
    : filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <section className="flex flex-col bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <div className="p-space-lg flex flex-col md:flex-row md:items-center justify-between gap-space-md bg-surface-container-lowest">
        <div className="flex flex-col">
          <div className="flex items-center gap-space-sm">
            <span className="font-headline-md text-headline-md text-on-surface">
              {title}
            </span>
            <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-numeric text-[11px]">
              {filtered.length}
            </span>
          </div>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            {subtitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-space-sm">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
              search
            </span>
            <input
              type="text"
              value={localFilter}
              onChange={(e) => {
                setLocalFilter(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by customer, name, or #..."
              className="pl-9 pr-3 py-1.5 rounded-lg bg-surface-container-low text-on-surface font-body-sm text-body-sm placeholder:text-on-surface-variant/60 focus:bg-surface-container-lowest focus:outline-none focus:ring-1 focus:ring-primary transition-all"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setPage(1);
            }}
            className="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface font-headline-md text-body-sm hover:bg-surface-container-high transition-colors focus:outline-none"
            aria-label="Filter by category"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === 'All' ? 'All Categories' : cat}
              </option>
            ))}
          </select>

          {isDashboardPreview && onViewAll && (
            <button
              type="button"
              onClick={onViewAll}
              className="flex items-center gap-1 text-primary font-headline-md text-body-sm hover:underline ml-1"
            >
              <span>View All ({orders.length})</span>
              <span className="material-symbols-outlined text-[16px]">
                arrow_forward
              </span>
            </button>
          )}
        </div>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="p-12 text-center border-t border-outline-variant/20 flex flex-col items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
            <span className="material-symbols-outlined text-[24px]">
              inventory_2
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-headline-md text-body-md text-on-surface">
              No orders found
            </span>
            <span className="font-body-sm text-body-sm text-on-surface-variant">
              Create your first order to start tracking revenue and fulfillment.
            </span>
          </div>
          <button
            type="button"
            onClick={onNewOrder}
            className="mt-1 px-4 py-2 rounded-lg bg-primary text-on-primary font-headline-md text-body-sm hover:bg-primary-container transition-colors"
          >
            + Add New Order
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-low">
              <tr>
                <th className="py-3 pl-space-lg pr-2 font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase w-12">
                  Done
                </th>
                <th className="py-3 px-space-md font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase">
                  Order Detail
                </th>
                <th className="py-3 px-space-md font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase">
                  Assigned Customer
                </th>
                <th className="py-3 px-space-md font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase">
                  Category
                </th>
                <th className="py-3 px-space-md font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase text-right">
                  Amount
                </th>
                <th className="py-3 px-space-md font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase">
                  Due Date
                </th>
                <th className="py-3 px-space-md font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase">
                  Status
                </th>
                <th className="py-3 px-space-lg font-label-caps text-label-caps text-on-surface-variant tracking-wider uppercase text-center">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-outline-variant/15 text-body-sm font-body-sm">
              {visibleOrders.map((order) => {
                const customer = customerMap.get(order.customerId);
                const customerName = customer?.name || 'Unassigned';
                const customerSegment = customer?.segment || 'No customer';
                const isCompleted = order.status === 'Completed';
                const statusStyle =
                  STATUS_STYLES[order.status] || STATUS_STYLES.Pending;

                return (
                  <tr
                    key={order.id}
                    className="hover:bg-surface-container-low transition-colors group"
                  >
                    <td className="py-3.5 pl-space-lg pr-2">
                      <button
                        type="button"
                        onClick={() => onToggleComplete(order)}
                        title={
                          isCompleted
                            ? 'Undo completion'
                            : 'Mark order as completed'
                        }
                        aria-label={
                          isCompleted
                            ? `Undo completion for ${order.name}`
                            : `Complete ${order.name}`
                        }
                        className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                          isCompleted
                            ? 'bg-tertiary-fixed text-tertiary hover:bg-tertiary-fixed-dim'
                            : 'bg-surface-container text-on-surface-variant hover:bg-primary-fixed hover:text-primary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          {isCompleted
                            ? 'check_circle'
                            : 'radio_button_unchecked'}
                        </span>
                      </button>
                    </td>

                    <td className="py-3.5 px-space-md">
                      <div className="flex flex-col max-w-xs">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-headline-md text-body-md transition-colors ${
                              isCompleted
                                ? 'text-on-surface-variant line-through'
                                : 'text-on-surface group-hover:text-primary'
                            }`}
                          >
                            {order.name}
                          </span>
                          {order.productUrl && (
                            <a
                              href={order.productUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              title="Open product link"
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-primary-fixed text-on-primary-fixed text-[10px] font-semibold hover:bg-primary-fixed-dim transition-colors shrink-0"
                            >
                              <span className="material-symbols-outlined text-[12px]">
                                open_in_new
                              </span>
                              <span>Link</span>
                            </a>
                          )}
                        </div>
                        <span className="font-label-numeric text-[12px] text-on-surface-variant truncate">
                          {order.orderCode}
                          {order.description ? ` · ${order.description}` : ''}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-space-md">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-primary-fixed text-on-primary-fixed font-bold text-xs flex items-center justify-center shrink-0">
                          {getInitials(customerName)}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-on-surface font-medium leading-none">
                            {customerName}
                          </span>
                          <span className="text-[11px] text-on-surface-variant">
                            {customerSegment}
                          </span>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-space-md">
                      <span className="px-2 py-0.5 rounded-full bg-surface-container text-on-surface font-label-caps text-label-caps whitespace-nowrap">
                        {order.category || 'General'}
                      </span>
                    </td>

                    <td className="py-3.5 px-space-md text-right">
                      <span className="font-label-numeric text-label-numeric font-bold text-on-surface">
                        {formatCurrency(order.amount)}
                      </span>
                    </td>

                    <td className="py-3.5 px-space-md">
                      <span className="font-label-numeric text-[12px] text-on-surface-variant">
                        {order.dueDate || '—'}
                      </span>
                    </td>

                    <td className="py-3.5 px-space-md">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-label-caps text-label-caps font-semibold whitespace-nowrap ${statusStyle.pill}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${statusStyle.dot}`}
                        />
                        {order.status}
                      </span>
                    </td>

                    <td className="py-3.5 px-space-lg text-center">
                      <div className="inline-flex items-center gap-1">
                        {isCompleted && (
                          <button
                            type="button"
                            onClick={() => onToggleComplete(order)}
                            title="Undo completion"
                            className="px-2 py-1 rounded bg-surface-container text-on-surface font-label-caps text-[10px] hover:bg-surface-container-high"
                          >
                            Undo
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onEditOrder(order)}
                          title="Edit order"
                          className="p-1.5 rounded text-on-surface-variant hover:text-primary hover:bg-surface-container"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            edit
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteOrder(order.id)}
                          title="Delete order"
                          className="p-1.5 rounded text-on-surface-variant hover:text-error hover:bg-error-container/50"
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            delete
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {!isDashboardPreview && filtered.length > 0 && (
        <div className="p-space-md bg-surface-container-low flex flex-wrap items-center justify-between gap-space-sm">
          <span className="font-label-numeric text-label-numeric text-on-surface-variant">
            Showing {(safePage - 1) * PAGE_SIZE + 1} to{' '}
            {Math.min(safePage * PAGE_SIZE, filtered.length)} of{' '}
            {filtered.length} orders
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface font-headline-md text-[12px] shadow-sm disabled:opacity-50"
            >
              Previous
            </button>
            <span className="px-3 py-1 font-label-numeric text-[12px] text-on-surface-variant">
              Page {safePage} / {totalPages}
            </span>
            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="px-3 py-1 rounded bg-surface-container-lowest text-on-surface font-headline-md text-[12px] shadow-sm disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
