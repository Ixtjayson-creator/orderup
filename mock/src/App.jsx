import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { api } from './api';
import { computeAnalytics, isDueOrder } from './utils/analytics';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import WelcomeBanner from './components/WelcomeBanner';
import KpiCards from './components/KpiCards';
import OrderDistributionCard from './components/OrderDistributionCard';
import RevenueAnalyticsCard from './components/RevenueAnalyticsCard';
import RecentOrdersTable from './components/RecentOrdersTable';
import CompaniesView from './components/CompaniesView';
import OrderModal from './components/OrderModal';
import CompanyModal from './components/CompanyModal';
import UndoToast from './components/UndoToast';

const TAB_META = {
  'all-orders': {
    title: 'All Orders',
    subtitle: 'Complete list of all saved orders',
  },
  'pending-orders': {
    title: 'Pending Orders',
    subtitle: 'Orders currently awaiting fulfillment',
  },
  'due-orders': {
    title: 'Due Orders',
    subtitle: 'Orders marked Due Soon or due within 7 days',
  },
  'completed-orders': {
    title: 'Completed Orders',
    subtitle: 'Fulfilled orders contributing to earned revenue',
  },
};

export default function App() {
  const [orders, setOrders] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [companyModalOpen, setCompanyModalOpen] = useState(false);
  const [undoItem, setUndoItem] = useState(null);
  const undoTimerRef = useRef(null);

  const loadData = useCallback(async () => {
    try {
      setError('');
      const data = await api.getData();
      setOrders(data.orders || []);
      setCompanies(data.companies || []);
    } catch (err) {
      setError(err.message || 'Failed to connect to local database server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
    return () => {
      if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    };
  }, [loadData]);

  const analytics = useMemo(
    () => computeAnalytics(orders, companies),
    [orders, companies]
  );

  const searchedOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return orders;
    return orders.filter((o) => {
      const companyName =
        analytics.companyMap.get(o.companyId)?.name || 'Unassigned';
      return (
        o.name.toLowerCase().includes(q) ||
        (o.description || '').toLowerCase().includes(q) ||
        (o.category || '').toLowerCase().includes(q) ||
        (o.orderCode || '').toLowerCase().includes(q) ||
        companyName.toLowerCase().includes(q)
      );
    });
  }, [orders, searchQuery, analytics.companyMap]);

  const tabOrders = useMemo(() => {
    switch (activeTab) {
      case 'pending-orders':
        return searchedOrders.filter((o) => o.status === 'Pending');
      case 'due-orders':
        return searchedOrders.filter(isDueOrder);
      case 'completed-orders':
        return searchedOrders.filter((o) => o.status === 'Completed');
      default:
        return searchedOrders;
    }
  }, [activeTab, searchedOrders]);

  async function handleSaveOrder(payload) {
    if (editingOrder) {
      const updated = await api.updateOrder(editingOrder.id, payload);
      setOrders((prev) =>
        prev.map((o) => (o.id === updated.id ? updated : o))
      );
      setEditingOrder(null);
    } else {
      const created = await api.createOrder(payload);
      setOrders((prev) => [created, ...prev]);
    }
  }

  async function handleDeleteOrder(id) {
    await api.deleteOrder(id);
    setOrders((prev) => prev.filter((o) => o.id !== id));
  }

  async function handleToggleComplete(order) {
    if (order.status === 'Completed') {
      const revertTo = order.previousStatus || 'Pending';
      const updated = await api.updateOrder(order.id, { status: revertTo });
      setOrders((prev) =>
        prev.map((o) => (o.id === updated.id ? updated : o))
      );
      setUndoItem(null);
      return;
    }

    const previousStatus = order.status || 'Pending';
    const updated = await api.updateOrder(order.id, { status: 'Completed' });
    setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));

    if (undoTimerRef.current) clearTimeout(undoTimerRef.current);
    setUndoItem({ order: updated, previousStatus });
    undoTimerRef.current = setTimeout(() => {
      setUndoItem(null);
    }, 8000);
  }

  async function handleUndoCompletion() {
    if (!undoItem) return;
    const { order, previousStatus } = undoItem;
    const updated = await api.updateOrder(order.id, {
      status: previousStatus || 'Pending',
    });
    setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
    setUndoItem(null);
  }

  async function handleSaveCompany(payload) {
    const created = await api.createCompany(payload);
    setCompanies((prev) => [...prev, created]);
  }

  async function handleDeleteCompany(id) {
    await api.deleteCompany(id);
    setCompanies((prev) => prev.filter((c) => c.id !== id));
    setOrders((prev) =>
      prev.map((o) => (o.companyId === id ? { ...o, companyId: '' } : o))
    );
  }

  function openNewOrderModal() {
    setEditingOrder(null);
    setOrderModalOpen(true);
  }

  function openEditOrderModal(order) {
    setEditingOrder(order);
    setOrderModalOpen(true);
  }

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        counts={{
          totalOrders: analytics.totalOrders,
          pendingCount: analytics.pendingCount,
          dueCount: analytics.dueCount,
          completedCount: analytics.completedCount,
          companiesCount: companies.length,
        }}
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <Header
          onMenuClick={() => setMobileMenuOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onNewOrder={openNewOrderModal}
        />

        <main className="w-full pt-24 bg-surface px-space-md lg:px-space-lg pb-space-lg flex-1">
          <div className="flex flex-col w-full gap-space-xl">
            {error && (
              <div className="px-4 py-3 rounded-xl bg-error-container text-on-error-container font-body-sm text-body-sm flex items-center justify-between">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={loadData}
                  className="font-semibold underline"
                >
                  Retry
                </button>
              </div>
            )}

            {activeTab === 'dashboard' && (
              <>
                <WelcomeBanner
                  onNewOrder={openNewOrderModal}
                  onNewCompany={() => setCompanyModalOpen(true)}
                />
                <KpiCards analytics={analytics} />
                <section className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
                  <OrderDistributionCard
                    distribution={analytics.distribution}
                    totalOrders={analytics.totalOrders}
                  />
                  <RevenueAnalyticsCard analytics={analytics} />
                </section>
                <RecentOrdersTable
                  title="Recent Orders"
                  subtitle="Latest transactional records and fulfillment status"
                  orders={searchedOrders}
                  companyMap={analytics.companyMap}
                  onToggleComplete={handleToggleComplete}
                  onEditOrder={openEditOrderModal}
                  onDeleteOrder={handleDeleteOrder}
                  onNewOrder={openNewOrderModal}
                  onViewAll={() => setActiveTab('all-orders')}
                  isDashboardPreview
                />
              </>
            )}

            {activeTab !== 'dashboard' && activeTab !== 'companies' && (
              <RecentOrdersTable
                title={TAB_META[activeTab]?.title || 'Orders'}
                subtitle={TAB_META[activeTab]?.subtitle || ''}
                orders={tabOrders}
                companyMap={analytics.companyMap}
                onToggleComplete={handleToggleComplete}
                onEditOrder={openEditOrderModal}
                onDeleteOrder={handleDeleteOrder}
                onNewOrder={openNewOrderModal}
              />
            )}

            {activeTab === 'companies' && (
              <CompaniesView
                companies={companies}
                companySales={analytics.companySales}
                onNewCompany={() => setCompanyModalOpen(true)}
                onDeleteCompany={handleDeleteCompany}
              />
            )}

            {loading && (
              <div className="text-center py-8 font-body-sm text-on-surface-variant">
                Loading local database...
              </div>
            )}
          </div>
        </main>
      </div>

      <OrderModal
        open={orderModalOpen}
        onClose={() => {
          setOrderModalOpen(false);
          setEditingOrder(null);
        }}
        onSave={handleSaveOrder}
        companies={companies}
        initialOrder={editingOrder}
        onOpenCompanyModal={() => setCompanyModalOpen(true)}
      />

      <CompanyModal
        open={companyModalOpen}
        onClose={() => setCompanyModalOpen(false)}
        onSave={handleSaveCompany}
      />

      <UndoToast
        undoItem={undoItem}
        onUndo={handleUndoCompletion}
        onDismiss={() => setUndoItem(null)}
      />
    </div>
  );
}
