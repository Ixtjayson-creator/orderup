import React, { useEffect, useState } from 'react';

const TIERS = [
  'Tier-1 SLA',
  'Global Enterprise',
  'Healthcare Tech',
  'Omnichannel',
  'Agency & Ads',
  'Enterprise',
];

export default function CompanyModal({ open, onClose, onSave }) {
  const [name, setName] = useState('');
  const [tier, setTier] = useState('Tier-1 SLA');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    setName('');
    setTier('Tier-1 SLA');
    setError('');
  }, [open]);

  if (!open) return null;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError('Company name is required.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      await onSave({ name: name.trim(), tier: tier.trim() });
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to save company');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-surface/45 backdrop-blur-sm">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-xl shadow-2xl border border-outline-variant/40 overflow-hidden">
        <div className="px-space-lg py-space-md border-b border-outline-variant/20 flex items-center justify-between">
          <div>
            <h2 className="font-headline-md text-headline-md text-on-surface">
              Add Company
            </h2>
            <p className="font-body-sm text-body-sm text-on-surface-variant">
              Available immediately in order assignment dropdowns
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

          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Company Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Apex Global Logistics"
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-body-md text-body-md text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="font-label-caps text-label-caps text-on-surface-variant uppercase">
              Account Tier / Segment
            </label>
            <select
              value={tier}
              onChange={(e) => setTier(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/40 font-body-sm text-body-sm text-on-surface focus:outline-none focus:bg-surface-container-lowest focus:border-primary focus:ring-1 focus:ring-primary"
            >
              {TIERS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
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
              {submitting ? 'Saving...' : 'Save Company'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
