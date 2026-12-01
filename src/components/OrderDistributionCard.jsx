import React from 'react';

const PALETTE = [
  { text: 'text-primary', dot: 'bg-primary' },
  { text: 'text-primary-container', dot: 'bg-primary-container' },
  { text: 'text-tertiary-fixed-dim', dot: 'bg-tertiary-fixed-dim' },
  { text: 'text-secondary-fixed-dim', dot: 'bg-secondary-fixed-dim' },
  { text: 'text-outline-variant', dot: 'bg-outline-variant' },
];

const RADIUS = 62;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function OrderDistributionCard({ distribution, totalOrders }) {
  const topSegments = distribution.slice(0, 4);
  const rest = distribution.slice(4);
  const displaySegments =
    rest.length > 0
      ? [
          ...topSegments,
          {
            id: '__other__',
            name: 'Other Customers',
            count: rest.reduce((s, r) => s + r.count, 0),
            percent:
              totalOrders > 0
                ? Math.round(
                    (rest.reduce((s, r) => s + r.count, 0) / totalOrders) * 100
                  )
                : 0,
          },
        ]
      : topSegments;

  let offset = 0;
  const chartSegments = displaySegments.map((seg, idx) => {
    const fraction = totalOrders > 0 ? seg.count / totalOrders : 0;
    const length = Math.max(0, fraction * CIRCUMFERENCE - 2);
    const currentOffset = -offset;
    offset += fraction * CIRCUMFERENCE;
    const color = PALETTE[idx % PALETTE.length];
    return {
      ...seg,
      color,
      dasharray: `${length} ${CIRCUMFERENCE}`,
      dashoffset: String(currentOffset),
    };
  });

  return (
    <div className="lg:col-span-5 flex flex-col justify-between p-space-xl bg-surface-container-lowest rounded-xl shadow-sm">
      <div className="flex items-center justify-between pb-space-md">
        <div className="flex flex-col">
          <span className="font-headline-md text-headline-md text-on-surface">
            Order Distribution
          </span>
          <span className="font-body-sm text-body-sm text-on-surface-variant">
            Order share across saved customers
          </span>
        </div>
      </div>

      <div className="relative flex items-center justify-center my-space-lg">
        <svg className="w-52 h-52 -rotate-90 transform" viewBox="0 0 160 160">
          <circle
            className="text-surface-container-low"
            cx="80"
            cy="80"
            fill="transparent"
            r={RADIUS}
            stroke="currentColor"
            strokeWidth="18"
          />
          {chartSegments.map((seg) => (
            <circle
              key={seg.id}
              className={`${seg.color.text} transition-all duration-500`}
              cx="80"
              cy="80"
              fill="transparent"
              r={RADIUS}
              stroke="currentColor"
              strokeDasharray={seg.dasharray}
              strokeDashoffset={seg.dashoffset}
              strokeLinecap="round"
              strokeWidth="18"
            />
          ))}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="font-headline-xl text-headline-xl text-on-surface font-extrabold leading-none font-label-numeric">
            {totalOrders}
          </span>
          <span className="font-label-caps text-label-caps text-on-surface-variant uppercase mt-1">
            Orders Tracked
          </span>
          <span className="px-2 py-0.5 mt-1 rounded-full bg-surface-container text-on-surface-variant font-label-numeric text-[10px]">
            {totalOrders > 0 ? 'Live Sync' : 'No Orders Yet'}
          </span>
        </div>
      </div>

      {chartSegments.length === 0 ? (
        <div className="text-center py-space-sm font-body-sm text-body-sm text-on-surface-variant">
          Create orders to see distribution across customers.
        </div>
      ) : (
        <div className="flex flex-col gap-2.5 pt-space-sm">
          {chartSegments.map((seg) => (
            <div
              key={seg.id}
              className="flex items-center justify-between text-body-sm font-body-sm"
            >
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${seg.color.dot}`} />
                <span className="text-on-surface font-medium">{seg.name}</span>
              </div>
              <div className="flex items-center gap-space-sm">
                <span className="font-label-numeric text-label-numeric text-on-surface font-semibold">
                  {seg.count}
                </span>
                <span className="font-label-caps text-label-caps text-on-surface-variant">
                  ({seg.percent}%)
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
