import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, 'data');
const DB_PATH = path.join(DATA_DIR, 'db.json');
const PORT = process.env.PORT || 3001;

const DEFAULT_DB = { customers: [], orders: [] };

async function ensureDb() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DB_PATH);
  } catch {
    await fs.writeFile(DB_PATH, JSON.stringify(DEFAULT_DB, null, 2), 'utf8');
  }
}

async function readDb() {
  await ensureDb();
  const raw = await fs.readFile(DB_PATH, 'utf8');
  try {
    const parsed = JSON.parse(raw);
    return {
      customers: Array.isArray(parsed.customers) ? parsed.customers : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch {
    return { ...DEFAULT_DB };
  }
}

let writeLock = Promise.resolve();

function writeDb(data) {
  const next = writeLock.then(async () => {
    await ensureDb();
    const tmpPath = `${DB_PATH}.${crypto.randomUUID()}.tmp`;
    await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), 'utf8');
    await fs.rename(tmpPath, DB_PATH);
  });
  writeLock = next.catch(() => {});
  return next;
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) return resolve({});
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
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

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {});
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      return sendJson(res, 200, { ok: true, dbPath: DB_PATH });
    }

    if (req.method === 'GET' && pathname === '/api/data') {
      const db = await readDb();
      return sendJson(res, 200, db);
    }

    if (req.method === 'POST' && pathname === '/api/customers') {
      const body = await readBody(req);
      const name = String(body.name || '').trim();
      if (!name) return sendJson(res, 400, { error: 'Customer name is required' });

      const db = await readDb();
      const customer = {
        id: crypto.randomUUID(),
        name,
        segment: String(body.segment || 'Regular').trim(),
        contact: String(body.contact || '').trim(),
        createdAt: new Date().toISOString(),
      };
      db.customers.push(customer);
      await writeDb(db);
      return sendJson(res, 201, customer);
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/customers/')) {
      const id = pathname.replace('/api/customers/', '');
      const db = await readDb();
      const before = db.customers.length;
      db.customers = db.customers.filter((c) => c.id !== id);
      if (db.customers.length === before) {
        return sendJson(res, 404, { error: 'Customer not found' });
      }
      db.orders = db.orders.map((o) =>
        o.customerId === id ? { ...o, customerId: '' } : o
      );
      await writeDb(db);
      return sendJson(res, 200, { deleted: id });
    }

    if (req.method === 'POST' && pathname === '/api/orders') {
      const body = await readBody(req);
      const name = String(body.name || '').trim();
      if (!name) return sendJson(res, 400, { error: 'Order name is required' });

      const db = await readDb();
      const now = new Date().toISOString();
      const order = {
        id: crypto.randomUUID(),
        orderCode: nextOrderNumber(db.orders),
        name,
        description: String(body.description || '').trim(),
        category: String(body.category || 'Other').trim(),
        productUrl: String(body.productUrl || '').trim(),
        customerId: String(body.customerId || '').trim(),
        amount: Math.max(0, Number(body.amount) || 0),
        status: body.status || 'Pending',
        dueDate: String(body.dueDate || '').trim(),
        previousStatus: null,
        completedAt: body.status === 'Completed' ? now : null,
        createdAt: now,
        updatedAt: now,
      };
      db.orders.unshift(order);
      await writeDb(db);
      return sendJson(res, 201, order);
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/orders/')) {
      const id = pathname.replace('/api/orders/', '');
      const body = await readBody(req);
      const db = await readDb();
      const idx = db.orders.findIndex((o) => o.id === id);
      if (idx === -1) return sendJson(res, 404, { error: 'Order not found' });

      const current = db.orders[idx];
      const nextStatus = body.status !== undefined ? body.status : current.status;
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
        ...(body.name !== undefined ? { name: String(body.name).trim() } : {}),
        ...(body.description !== undefined
          ? { description: String(body.description).trim() }
          : {}),
        ...(body.category !== undefined
          ? { category: String(body.category).trim() }
          : {}),
        ...(body.productUrl !== undefined
          ? { productUrl: String(body.productUrl).trim() }
          : {}),
        ...(body.customerId !== undefined
          ? { customerId: String(body.customerId).trim() }
          : {}),
        ...(body.amount !== undefined
          ? { amount: Math.max(0, Number(body.amount) || 0) }
          : {}),
        ...(body.dueDate !== undefined
          ? { dueDate: String(body.dueDate).trim() }
          : {}),
        status: nextStatus,
        previousStatus,
        completedAt,
        updatedAt: now,
      };

      db.orders[idx] = updated;
      await writeDb(db);
      return sendJson(res, 200, updated);
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/orders/')) {
      const id = pathname.replace('/api/orders/', '');
      const db = await readDb();
      const before = db.orders.length;
      db.orders = db.orders.filter((o) => o.id !== id);
      if (db.orders.length === before) {
        return sendJson(res, 404, { error: 'Order not found' });
      }
      await writeDb(db);
      return sendJson(res, 200, { deleted: id });
    }

    return sendJson(res, 404, { error: 'Not found' });
  } catch (err) {
    return sendJson(res, 500, { error: err.message || 'Server error' });
  }
});

ensureDb().then(() => {
  server.listen(PORT, () => {
    console.log(`OrderUp DB server listening on http://localhost:${PORT}`);
  });
});
