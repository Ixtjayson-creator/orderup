import React, { useEffect, useState } from 'react';

const PRESET_CATEGORIES = ['Temu', 'AliExpress', 'Shein', 'Amazon'];
const CATEGORY_OPTIONS = [...PRESET_CATEGORIES, 'Other'];

const STATUSES = ['Pending', 'Processing', 'Due Soon', 'Completed'];

const SEGMENTS = [
  'VIP',
  'Regular',
  'Wholesale',
  'Retail',
  'Enterprise',
  'New',
];

export default function OrderModal({
  open,
  onClose,
  onSave,
  customers,
  initialOrder,
  defaultNewCustomer = false,
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [categorySelect, setCategorySelect] = useState('Temu');
  const [customCategory, setCustomCategory] = useState('');
  const [productUrl, setProductUrl] = useState('');
  const [customerMode, setCustomerMode] = useState('existing');
  const [customerId, setCustomerId] = useState('');
  const [newCustomerName, setNewCustomerName] = useState('');
  const [newCustomerSegment, setNewCustomerSegment] = useState('Regular');
  const [newCustomerContact, setNewCustomerContact] = useState('');
  const [amount, setAmount] = useState('');
  const [status, setStatus] = useState('Pending');
  const [dueDate, setDueDate] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (initialOrder) {
      setName(initialOrder.name || '');
      setDescription(initialOrder.description || '');
      const existingCat = initialOrder.category || 'Temu';
      if (PRESET_CATEGORIES.includes(existingCat)) {
        setCategorySelect(existingCat);
        setCustomCategory('');
      } else {
        setCategorySelect('Other');
        setCustomCategory(existingCat === 'Other' ? '' : existingCat);
      }
      setProductUrl(initialOrder.productUrl || '');
      setCustomerMode('existing');
      setCustomerId(initialOrder.customerId || '');
      setAmount(
        initialOrder.amount !== undefined ? String(initialOrder.amount) : ''
      );
      setStatus(initialOrder.status || 'Pending');
      setDueDate(initialOrder.dueDate || '');
    } else {
      setName('');
      setDescription('');
      setCategorySelect('Temu');
      setCustomCategory('');
      setProductUrl('');
      setCustomerMode(
        defaultNewCustomer || customers.length === 0 ? 'new' : 'existing'
      );
      setCustomerId(customers[0]?.id || '');
      setAmount('');
      setStatus('Pending');
      setDueDate('');
    }
    setNewCustomerName('');
    setNewCustomerSegment('Regular');
    setNewCustomerContact('');
    setError('');
  }, [open, initialOrder, customers, defaultNewCustomer]);

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Order name is required.');
      return;
    }
    if (customerMode === 'new' && !newCustomerName.trim()) {
      setError('Customer name is required when creating a new customer.');
      return;
    }

    const finalCategory =
      categorySelect === 'Other'
        ? customCategory.trim() || 'Other'
        : categorySelect;

    setSubmitting(true);
    setError('');
    try {
      await onSave({
        order: {
          name: name.trim(),
          description: description.trim(),
          category: finalCategory,
          productUrl: productUrl.trim(),
          customerId,
          amount: Number(amount) || 0,
          status,
          dueDate,
        },
        newCustomer:
          customerMode === 'new'
            ? {
                name: newCustomerName.trim(),
                segment: newCustomerSegment,
                contact: newCustomerContact.trim(),
              }
            : null,
      });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save order');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-lg bg-surface-container-lowest rounded-xl shadow-2xl border border-outline-variant/40 overflow-hidden my-auto">
        <div className="px-space-lg py-space-md border-b border-outline-variant/20 flex items-center justify-between">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              {initialOrder ? 'Edit Order' : 'New Order & Customer'}
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Assign an existing customer or create one inline
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-space-lg flex flex-col gap-space-md">
          {error && (
            <div className="px-3 py-2 rounded-lg bg-error-container text-on-error-container font-body-sm text-body-sm">
              {error}
            </div>
          )}

          {/* Customer Section */}
          <div className="p-space-md rounded-xl bg-surface-container-low/60 border border-outline-variant/30 flex flex-col gap-space-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Customer
              </span>
              <div className="flex items-center bg-surface-container p-0.5 rounded-lg">
                <button
                  type="button"
                  onClick={() => setCustomerMode('existing')}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                    customerMode === 'existing'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  Existing
                </button>
                <button
                  type="button"
                  onClick={() => setCustomerMode('new')}
                  className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors ${
                    customerMode === 'new'
                      ? 'bg-surface-container-lowest text-primary shadow-sm'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  + New Customer
                </button>
              </div>
            </div>

            {customerMode === 'existing' ? (
              <select
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value="">Unassigned</option>
                {customers.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.segment || 'Regular'})
                  </option>
                ))}
              </select>
            ) : (
              <div className="flex flex-col gap-space-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                  <input
                    type="text"
                    value={newCustomerName}
                    onChange={(e) => setNewCustomerName(e.target.value)}
                    placeholder="Customer name *"
                    className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                    required={customerMode === 'new'}
                  />
                  <select
                    value={newCustomerSegment}
                    onChange={(e) => setNewCustomerSegment(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  >
                    {SEGMENTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  value={newCustomerContact}
                  onChange={(e) => setNewCustomerContact(e.target.value)}
                  placeholder="Email or phone (optional)"
                  className="w-full px-3 py-2 rounded-lg bg-surface-container-lowest border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              </div>
            )}
          </div>

          {/* Order Section */}
          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Order Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Summer Outfit Bundle"
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Description
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Size, color, quantity, or customer notes..."
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Product Link (URL)
            </label>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[18px]">
                link
              </span>
              <input
                type="url"
                value={productUrl}
                onChange={(e) => setProductUrl(e.target.value)}
                placeholder="https://www.temu.com/... or https://amazon.com/..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            <div className="flex flex-col gap-1">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Store / Category
              </label>
              <select
                value={categorySelect}
                onChange={(e) => setCategorySelect(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
              >
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              {categorySelect === 'Other' && (
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="Type store or category..."
                  className="mt-1 w-full px-3 py-1.5 rounded-lg bg-surface-container-lowest border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                />
              )}
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Amount (USD)
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-label-numeric text-label-numeric text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-md">
            <div className="flex flex-col gap-1">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
                Due Date
              </label>
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-label-numeric text-label-numeric text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-space-sm pt-space-sm border-t border-outline-variant/20">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg bg-surface-container text-on-surface font-headline-md text-body-sm hover:bg-surface-container-high transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="px-4 py-2 rounded-lg bg-primary text-on-primary font-headline-md text-body-sm shadow-sm hover:bg-primary-container transition-colors disabled:opacity-60"
            >
              {submitting
                ? 'Saving...'
                : initialOrder
                ? 'Save Changes'
                : customerMode === 'new'
                ? 'Create Customer & Order'
                : 'Create Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
