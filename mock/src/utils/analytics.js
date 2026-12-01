export function isDueOrder(order) {
  if (order.status === 'Completed') return false;
  if (order.status === 'Due Soon') return true;
  if (!order.dueDate) return false;
  const due = new Date(order.dueDate);
  if (Number.isNaN(due.getTime())) return false;
  const diffDays = (due.getTime() - Date.now()) / (1000 * 60 * 60 * 24);
  return diffDays <= 7;
}

export function computeAnalytics(orders, companies) {
  const companyMap = new Map(companies.map((c) => [c.id, c]));

  const totalOrders = orders.length;
  const completedOrders = orders.filter((o) => o.status === 'Completed');
  const pendingOrders = orders.filter((o) => o.status === 'Pending');
  const dueOrders = orders.filter(isDueOrder);
  const incompleteOrders = orders.filter((o) => o.status !== 'Completed');

  const revenueEarned = completedOrders.reduce(
    (sum, o) => sum + (Number(o.amount) || 0),
    0
  );
  const potentialRevenue = incompleteOrders.reduce(
    (sum, o) => sum + (Number(o.amount) || 0),
    0
  );

  const completionRate =
    totalOrders > 0
      ? Math.round((completedOrders.length / totalOrders) * 1000) / 10
      : 0;

  // Order distribution across companies (all orders)
  const distCounts = new Map();
  for (const o of orders) {
    const key = o.companyId && companyMap.has(o.companyId) ? o.companyId : '__unassigned__';
    distCounts.set(key, (distCounts.get(key) || 0) + 1);
  }

  const distribution = Array.from(distCounts.entries())
    .map(([key, count]) => ({
      id: key,
      name:
        key === '__unassigned__'
          ? 'Unassigned'
          : companyMap.get(key)?.name || 'Unknown',
      count,
      percent: totalOrders > 0 ? Math.round((count / totalOrders) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  // Completed sales by company (for Revenue Analytics)
  const salesByCompanyMap = new Map();
  for (const c of companies) {
    salesByCompanyMap.set(c.id, {
      id: c.id,
      name: c.name,
      tier: c.tier || 'Enterprise',
      completedRevenue: 0,
      pendingRevenue: 0,
      completedCount: 0,
      totalCount: 0,
    });
  }

  for (const o of orders) {
    const key = o.companyId && companyMap.has(o.companyId) ? o.companyId : '__unassigned__';
    if (!salesByCompanyMap.has(key)) {
      salesByCompanyMap.set(key, {
        id: key,
        name: 'Unassigned',
        tier: '—',
        completedRevenue: 0,
        pendingRevenue: 0,
        completedCount: 0,
        totalCount: 0,
      });
    }
    const entry = salesByCompanyMap.get(key);
    entry.totalCount += 1;
    if (o.status === 'Completed') {
      entry.completedRevenue += Number(o.amount) || 0;
      entry.completedCount += 1;
    } else {
      entry.pendingRevenue += Number(o.amount) || 0;
    }
  }

  const companySales = Array.from(salesByCompanyMap.values())
    .filter((c) => c.totalCount > 0 || c.id !== '__unassigned__')
    .sort((a, b) => b.completedRevenue - a.completedRevenue || b.pendingRevenue - a.pendingRevenue);

  const topSalesCompany = companySales.find((c) => c.completedRevenue > 0) || null;
  const avgCompletedOrder =
    completedOrders.length > 0 ? revenueEarned / completedOrders.length : 0;

  return {
    companyMap,
    totalOrders,
    completedCount: completedOrders.length,
    pendingCount: pendingOrders.length,
    dueCount: dueOrders.length,
    incompleteCount: incompleteOrders.length,
    revenueEarned,
    potentialRevenue,
    completionRate,
    distribution,
    companySales,
    topSalesCompany,
    avgCompletedOrder,
  };
}
