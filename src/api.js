const STORAGE_KEY = 'orderup_db_v1';
let useLocalStorage = false;

function readLocalDb() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { customers: [], orders: [] };
    const parsed = JSON.parse(raw);
    return {
      customers: Array.isArray(parsed.customers) ? parsed.customers : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch {
    return { customers: [], orders: [] };
  }
}

function writeLocalDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function nextOrderNumber(orders) {
  let max = 1000;
  for (const o of orders) {
    const match = String(o.orderCode || '').match(/(\d+)$/);
    if (match) {
      const n = Number(match[1]);
      if (n > max) max = n;
    }
  }
  return `#ORD-${max + 1}`;
}

function makeId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

async function requestApi(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new Error('NO_API_BACKEND');
  }
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export function isBrowserStorageMode() {
  return useLocalStorage;
}

export const api = {
  async getData() {
    try {
      const data = await requestApi('/api/data');
      useLocalStorage = false;
      return data;
    } catch {
      useLocalStorage = true;
      return readLocalDb();
    }
  },

  async createCustomer(payload) {
    if (!useLocalStorage) {
      try {
        return await requestApi('/api/customers', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      } catch (err) {
        if (err.message !== 'NO_API_BACKEND' && !err.message.includes('Failed to fetch')) {
          throw err;
        }
        useLocalStorage = true;
      }
    }
    const name = String(payload.name || '').trim();
    if (!name) throw new Error('Customer name is required');
    const db = readLocalDb();
    const customer = {
      id: makeId(),
      name,
      segment: String(payload.segment || 'Regular').trim(),
      contact: String(payload.contact || '').trim(),
      createdAt: new Date().toISOString(),
    };
    db.customers.push(customer);
    writeLocalDb(db);
    return customer;
  },

  async deleteCustomer(id) {
    if (!useLocalStorage) {
      try {
        return await requestApi(`/api/customers/${id}`, { method: 'DELETE' });
      } catch (err) {
        if (err.message !== 'NO_API_BACKEND' && !err.message.includes('Failed to fetch')) {
          throw err;
        }
        useLocalStorage = true;
      }
    }
    const db = readLocalDb();
    db.customers = db.customers.filter((c) => c.id !== id);
    db.orders = db.orders.map((o) =>
      o.customerId === id ? { ...o, customerId: '' } : o
    );
    writeLocalDb(db);
    return { deleted: id };
  },

  async createOrder(payload) {
    if (!useLocalStorage) {
      try {
        return await requestApi('/api/orders', {
          method: 'POST',
          body: JSON.stringify(payload),
        });
      } catch (err) {
        if (err.message !== 'NO_API_BACKEND' && !err.message.includes('Failed to fetch')) {
          throw err;
        }
        useLocalStorage = true;
      }
    }
    const name = String(payload.name || '').trim();
    if (!name) throw new Error('Order name is required');
    const db = readLocalDb();
    const now = new Date().toISOString();
    const order = {
      id: makeId(),
      orderCode: nextOrderNumber(db.orders),
      name,
      description: String(payload.description || '').trim(),
      category: String(payload.category || 'Other').trim(),
      productUrl: String(payload.productUrl || '').trim(),
      customerId: String(payload.customerId || '').trim(),
      amount: Math.max(0, Number(payload.amount) || 0),
      status: payload.status || 'Pending',
      dueDate: String(payload.dueDate || '').trim(),
      previousStatus: null,
      completedAt: payload.status === 'Completed' ? now : null,
      createdAt: now,
      updatedAt: now,
    };
    db.orders.unshift(order);
    writeLocalDb(db);
    return order;
  },

  async updateOrder(id, payload) {
    if (!useLocalStorage) {
      try {
        return await requestApi(`/api/orders/${id}`, {
          method: 'PATCH',
          body: JSON.stringify(payload),
        });
      } catch (err) {
        if (err.message !== 'NO_API_BACKEND' && !err.message.includes('Failed to fetch')) {
          throw err;
        }
        useLocalStorage = true;
      }
    }
    const db = readLocalDb();
    const idx = db.orders.findIndex((o) => o.id === id);
    if (idx === -1) throw new Error('Order not found');
    const current = db.orders[idx];
    const nextStatus = payload.status !== undefined ? payload.status : current.status;
    const now = new Date().toISOString();

    let previousStatus = current.previousStatus;
    let completedAt = current.completedAt;
    if (nextStatus === 'Completed' && current.status !== 'Completed') {
      previousStatus = current.status;
      completedAt = now;
    } else if (nextStatus !== 'Completed' && current.status === 'Completed') {
      previousStatus = null;
      completedAt = null;
    }

    const updated = {
      ...current,
      ...(payload.name !== undefined ? { name: String(payload.name).trim() } : {}),
      ...(payload.description !== undefined
        ? { description: String(payload.description).trim() }
        : {}),
      ...(payload.category !== undefined
        ? { category: String(payload.category).trim() }
        : {}),
      ...(payload.productUrl !== undefined
        ? { productUrl: String(payload.productUrl).trim() }
        : {}),
      ...(payload.customerId !== undefined
        ? { customerId: String(payload.customerId).trim() }
        : {}),
      ...(payload.amount !== undefined
        ? { amount: Math.max(0, Number(payload.amount) || 0) }
        : {}),
      ...(payload.dueDate !== undefined
        ? { dueDate: String(payload.dueDate).trim() }
        : {}),
      status: nextStatus,
      previousStatus,
      completedAt,
      updatedAt: now,
    };
    db.orders[idx] = updated;
    writeLocalDb(db);
    return updated;
  },

  async deleteOrder(id) {
    if (!useLocalStorage) {
      try {
        return await requestApi(`/api/orders/${id}`, { method: 'DELETE' });
      } catch (err) {
        if (err.message !== 'NO_API_BACKEND' && !err.message.includes('Failed to fetch')) {
          throw err;
        }
        useLocalStorage = true;
      }
    }
    const db = readLocalDb();
    db.orders = db.orders.filter((o) => o.id !== id);
    writeLocalDb(db);
    return { deleted: id };
  },
};

export function formatCurrency(value, decimals = 2) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(Number(value) || 0);
}

export function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'NA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}
