import React from 'react';

export default function UndoToast({ undoItem, onUndo, onDismiss }) {
  if (!undoItem) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-inverse-surface text-inverse-on-surface shadow-xl border border-outline-variant/20">
      <span className="material-symbols-outlined text-tertiary-fixed-dim text-[20px]">
        check_circle
      </span>
      <div className="flex flex-col">
        <span className="font-headline-md text-[13px] font-semibold">
          Marked &ldquo;{undoItem.order.name}&rdquo; as Completed
        </span>
        <span className="font-body-sm text-[11px] opacity-80">
          Previous status: {undoItem.previousStatus}
        </span>
      </div>
      <button
        type="button"
        onClick={onUndo}
        className="ml-2 px-3 py-1 rounded-lg bg-primary-fixed text-on-primary-fixed font-headline-md text-[12px] font-bold hover:bg-primary-fixed-dim transition-colors"
      >
        Undo
      </button>
      <button
        type="button"
        onClick={onDismiss}
        className="p-1 rounded hover:bg-white/10 text-inverse-on-surface/70 hover:text-inverse-on-surface"
        aria-label="Dismiss"
      >
        <span className="material-symbols-outlined text-[16px]">close</span>
      </button>
    </div>
  );
}
