import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { PRODUCTS, type Product } from '../src/data/products.js';
import { hashPassword, type UserRole } from './auth.js';

export interface DbUser {
  id: string;
  email: string;
  passwordHash: string;
  fullName: string;
  phone?: string;
  role: UserRole;
  createdAt: string;
}

export interface DbOrder {
  id: string;
  userId?: string | null;
  customerName: string;
  phone: string;
  email?: string;
  city: string;
  address: string;
  deliveryMethod: 'delivery' | 'pickup';
  pickupStore?: string;
  paymentMethod: 'cod' | 'bank';
  note?: string;
  items: Array<{ product: Product; quantity: number }>;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  couponCode?: string;
  status: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  createdAt: string;
  updatedAt?: string;
}

export interface DbLead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  message?: string;
  source: string;
  status: 'new' | 'contacted' | 'converted';
  createdAt: string;
}

interface LocalDbSchema {
  users: DbUser[];
  products: Product[];
  orders: DbOrder[];
  leads: DbLead[];
}

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

export const isSupabaseEnabled = Boolean(supabaseUrl && supabaseServiceKey);

const supabase: SupabaseClient | null = isSupabaseEnabled
  ? createClient(supabaseUrl!, supabaseServiceKey!, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : null;

const LOCAL_DB_DIR = path.resolve(process.cwd(), 'server', 'data');
const LOCAL_DB_FILE = path.join(LOCAL_DB_DIR, 'db.json');

let memoryDb: LocalDbSchema | null = null;

async function ensureLocalDb(): Promise<LocalDbSchema> {
  if (memoryDb) return memoryDb;

  try {
    if (fs.existsSync(LOCAL_DB_FILE)) {
      const raw = fs.readFileSync(LOCAL_DB_FILE, 'utf-8');
      memoryDb = JSON.parse(raw) as LocalDbSchema;
      return memoryDb;
    }
  } catch {
    // Fall back to fresh seed
  }

  const adminPass = await hashPassword('Admin@123');
  const customerPass = await hashPassword('Customer@123');

  memoryDb = {
    users: [
      {
        id: '00000000-0000-4000-8000-000000000001',
        email: 'admin@winecellar.vn',
        passwordHash: adminPass,
        fullName: 'Quản trị viên WINECELLAR.VN',
        phone: '0946698008',
        role: 'admin',
        createdAt: new Date().toISOString(),
      },
      {
        id: '00000000-0000-4000-8000-000000000002',
        email: 'customer@winecellar.vn',
        passwordHash: customerPass,
        fullName: 'Khách hàng VIP',
        phone: '0987654321',
        role: 'customer',
        createdAt: new Date().toISOString(),
      },
    ],
    products: [...PRODUCTS],
    orders: [
      {
        id: 'WCL-202601',
        userId: '00000000-0000-4000-8000-000000000002',
        customerName: 'Nguyễn Minh Tuấn',
        phone: '0912345678',
        email: 'tuan.nguyen@example.com',
        city: 'Hà Nội',
        address: 'Số 78 Vũ Phạm Hàm, Yên Hòa, Cầu Giấy',
        deliveryMethod: 'delivery',
        paymentMethod: 'bank',
        items: [{ product: PRODUCTS[1], quantity: 2 }],
        subtotal: PRODUCTS[1].price * 2,
        discount: 0,
        shippingFee: 0,
        total: PRODUCTS[1].price * 2,
        status: 'confirmed',
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
    ],
    leads: [
      {
        id: crypto.randomUUID(),
        name: 'Trần Hoàng Long',
        phone: '0909112233',
        message: 'Tư vấn 20 hộp quà Whisky tặng đối tác Tết 2027',
        source: 'modal_uu_dai',
        status: 'new',
        createdAt: new Date(Date.now() - 43200000).toISOString(),
      },
    ],
  };

  persistLocalDb();
  return memoryDb;
}

function persistLocalDb() {
  if (!memoryDb) return;
  try {
    fs.mkdirSync(LOCAL_DB_DIR, { recursive: true });
    fs.writeFileSync(LOCAL_DB_FILE, JSON.stringify(memoryDb, null, 2), 'utf-8');
  } catch {
    // Serverless read-only FS (e.g. Vercel without Supabase) keeps in-memory state cleanly
  }
}

function mapProductFromRow(row: Record<string, unknown>): Product {
  return {
    id: Number(row.id),
    name: String(row.name || ''),
    slug: String(row.slug || ''),
    originalUrl: String(row.original_url || ''),
    image: String(row.image || ''),
    price: Number(row.price || 0),
    originalPrice: row.original_price != null ? Number(row.original_price) : null,
    producer: String(row.producer || ''),
    producerSlug: String(row.producer_slug || ''),
    country: String(row.country || ''),
    abv: String(row.abv || ''),
    volume: String(row.volume || '700ml'),
    caskNumber: row.cask_number ? String(row.cask_number) : null,
    description: String(row.description || ''),
    inStock: Boolean(row.in_stock),
    badge: row.badge ? String(row.badge) : null,
    onSale: Boolean(row.on_sale),
    categories: Array.isArray(row.categories) ? (row.categories as string[]) : [],
    spiritType: String(row.spirit_type || 'Single Malt Whisky'),
    sku: String(row.sku || ''),
    rating: Number(row.rating || 5),
    votes: Number(row.votes || 3),
    sortIndex: Number(row.sort_index || 0),
  };
}

function mapProductToRow(p: Product): Record<string, unknown> {
  return {
    id: p.id,
    name: p.name,
    slug: p.slug,
    original_url: p.originalUrl,
    image: p.image,
    price: p.price,
    original_price: p.originalPrice,
    producer: p.producer,
    producer_slug: p.producerSlug,
    country: p.country,
    abv: p.abv,
    volume: p.volume,
    cask_number: p.caskNumber,
    description: p.description,
    in_stock: p.inStock,
    badge: p.badge,
    on_sale: p.onSale,
    categories: p.categories,
    spirit_type: p.spiritType,
    sku: p.sku,
    rating: p.rating,
    votes: p.votes,
    sort_index: p.sortIndex,
  };
}

// === USERS ===
export async function findUserByEmail(email: string): Promise<DbUser | null> {
  const norm = email.trim().toLowerCase();
  if (supabase) {
    const { data } = await supabase.from('users').select('*').eq('email', norm).maybeSingle();
    if (!data) return null;
    return {
      id: data.id,
      email: data.email,
      passwordHash: data.password_hash,
      fullName: data.full_name,
      phone: data.phone,
      role: data.role,
      createdAt: data.created_at,
    };
  }
  const db = await ensureLocalDb();
  return db.users.find((u) => u.email.toLowerCase() === norm) || null;
}

export async function createUser(input: {
  email: string;
  passwordHash: string;
  fullName: string;
  phone?: string;
  role?: UserRole;
}): Promise<DbUser> {
  const norm = input.email.trim().toLowerCase();
  if (supabase) {
    const { data, error } = await supabase
      .from('users')
      .insert({
        email: norm,
        password_hash: input.passwordHash,
        full_name: input.fullName,
        phone: input.phone || null,
        role: input.role || 'customer',
      })
      .select('*')
      .single();
    if (error) throw new Error(error.message);
    return {
      id: data.id,
      email: data.email,
      passwordHash: data.password_hash,
      fullName: data.full_name,
      phone: data.phone,
      role: data.role,
      createdAt: data.created_at,
    };
  }
  const db = await ensureLocalDb();
  const user: DbUser = {
    id: crypto.randomUUID(),
    email: norm,
    passwordHash: input.passwordHash,
    fullName: input.fullName,
    phone: input.phone,
    role: input.role || 'customer',
    createdAt: new Date().toISOString(),
  };
  db.users.push(user);
  persistLocalDb();
  return user;
}

// === PRODUCTS CRUD ===
export async function listProducts(): Promise<Product[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('price', { ascending: true });
    if (error) throw new Error(error.message);
    return (data || []).map(mapProductFromRow);
  }
  const db = await ensureLocalDb();
  return db.products;
}

export async function getProductBySlugOrId(slugOrId: string): Promise<Product | null> {
  if (supabase) {
    const isNum = /^\d+$/.test(slugOrId);
    const query = supabase.from('products').select('*');
    const { data } = isNum
      ? await query.eq('id', Number(slugOrId)).maybeSingle()
      : await query.eq('slug', slugOrId).maybeSingle();
    return data ? mapProductFromRow(data) : null;
  }
  const db = await ensureLocalDb();
  return (
    db.products.find((p) => p.slug === slugOrId || String(p.id) === slugOrId) || null
  );
}

export async function createProduct(product: Omit<Product, 'id'>): Promise<Product> {
  if (supabase) {
    const { data: maxRow } = await supabase
      .from('products')
      .select('id')
      .order('id', { ascending: false })
      .limit(1)
      .maybeSingle();
    const nextId = maxRow ? Number(maxRow.id) + 1 : Date.now();
    const full: Product = { ...product, id: nextId };
    const { data, error } = await supabase
      .from('products')
      .insert(mapProductToRow(full))
      .select('*')
      .single();
    if (error) throw new Error(error.message);
    return mapProductFromRow(data);
  }
  const db = await ensureLocalDb();
  const maxId = db.products.reduce((m, p) => Math.max(m, p.id), 100000);
  const full: Product = { ...product, id: maxId + 1 };
  db.products.unshift(full);
  persistLocalDb();
  return full;
}

export async function updateProduct(
  id: number,
  patch: Partial<Product>
): Promise<Product | null> {
  if (supabase) {
    const existing = await getProductBySlugOrId(String(id));
    if (!existing) return null;
    const merged: Product = { ...existing, ...patch, id };
    const { data, error } = await supabase
      .from('products')
      .update(mapProductToRow(merged))
      .eq('id', id)
      .select('*')
      .single();
    if (error) throw new Error(error.message);
    return mapProductFromRow(data);
  }
  const db = await ensureLocalDb();
  const idx = db.products.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  db.products[idx] = { ...db.products[idx], ...patch, id };
  persistLocalDb();
  return db.products[idx];
}

export async function deleteProduct(id: number): Promise<boolean> {
  if (supabase) {
    const { error, count } = await supabase
      .from('products')
      .delete({ count: 'exact' })
      .eq('id', id);
    if (error) throw new Error(error.message);
    return (count ?? 0) > 0;
  }
  const db = await ensureLocalDb();
  const before = db.products.length;
  db.products = db.products.filter((p) => p.id !== id);
  if (db.products.length === before) return false;
  persistLocalDb();
  return true;
}

// === ORDERS ===
export async function listOrders(userId?: string): Promise<DbOrder[]> {
  if (supabase) {
    let q = supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (userId) q = q.eq('user_id', userId);
    const { data, error } = await q;
    if (error) throw new Error(error.message);
    return (data || []).map((r) => ({
      id: r.id,
      userId: r.user_id,
      customerName: r.customer_name,
      phone: r.phone,
      email: r.email,
      city: r.city,
      address: r.address,
      deliveryMethod: r.delivery_method,
      pickupStore: r.pickup_store,
      paymentMethod: r.payment_method,
      note: r.note,
      items: r.items || [],
      subtotal: Number(r.subtotal),
      discount: Number(r.discount),
      shippingFee: Number(r.shipping_fee),
      total: Number(r.total),
      couponCode: r.coupon_code,
      status: r.status,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));
  }
  const db = await ensureLocalDb();
  return userId ? db.orders.filter((o) => o.userId === userId) : db.orders;
}

export async function createOrder(
  order: Omit<DbOrder, 'id' | 'createdAt' | 'status'>
): Promise<DbOrder> {
  const newOrder: DbOrder = {
    ...order,
    id: 'WCL-' + Math.floor(100000 + Math.random() * 900000),
    status: 'pending',
    createdAt: new Date().toISOString(),
  };
  if (supabase) {
    const { error } = await supabase.from('orders').insert({
      id: newOrder.id,
      user_id: newOrder.userId || null,
      customer_name: newOrder.customerName,
      phone: newOrder.phone,
      email: newOrder.email || null,
      city: newOrder.city,
      address: newOrder.address,
      delivery_method: newOrder.deliveryMethod,
      pickup_store: newOrder.pickupStore || null,
      payment_method: newOrder.paymentMethod,
      note: newOrder.note || null,
      items: newOrder.items,
      subtotal: newOrder.subtotal,
      discount: newOrder.discount,
      shipping_fee: newOrder.shippingFee,
      total: newOrder.total,
      coupon_code: newOrder.couponCode || null,
      status: newOrder.status,
    });
    if (error) throw new Error(error.message);
    return newOrder;
  }
  const db = await ensureLocalDb();
  db.orders.unshift(newOrder);
  persistLocalDb();
  return newOrder;
}

export async function updateOrderStatus(
  id: string,
  status: DbOrder['status']
): Promise<DbOrder | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from('orders')
      .update({ status })
      .eq('id', id)
      .select('*')
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return null;
    return {
      id: data.id,
      userId: data.user_id,
      customerName: data.customer_name,
      phone: data.phone,
      email: data.email,
      city: data.city,
      address: data.address,
      deliveryMethod: data.delivery_method,
      pickupStore: data.pickup_store,
      paymentMethod: data.payment_method,
      note: data.note,
      items: data.items || [],
      subtotal: Number(data.subtotal),
      discount: Number(data.discount),
      shippingFee: Number(data.shipping_fee),
      total: Number(data.total),
      couponCode: data.coupon_code,
      status: data.status,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  }
  const db = await ensureLocalDb();
  const order = db.orders.find((o) => o.id === id);
  if (!order) return null;
  order.status = status;
  order.updatedAt = new Date().toISOString();
  persistLocalDb();
  return order;
}

// === LEADS ===
export async function listLeads(): Promise<DbLead[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) throw new Error(error.message);
    return (data || []).map((r) => ({
      id: r.id,
      name: r.name,
      phone: r.phone,
      email: r.email,
      message: r.message,
      source: r.source,
      status: r.status,
      createdAt: r.created_at,
    }));
  }
  const db = await ensureLocalDb();
  return db.leads;
}

export async function createLead(
  lead: Omit<DbLead, 'id' | 'status' | 'createdAt'>
): Promise<DbLead> {
  const entry: DbLead = {
    ...lead,
    id: crypto.randomUUID(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  if (supabase) {
    const { error } = await supabase.from('leads').insert({
      id: entry.id,
      name: entry.name,
      phone: entry.phone,
      email: entry.email || null,
      message: entry.message || null,
      source: entry.source,
      status: entry.status,
    });
    if (error) throw new Error(error.message);
    return entry;
  }
  const db = await ensureLocalDb();
  db.leads.unshift(entry);
  persistLocalDb();
  return entry;
}

export async function updateLeadStatus(
  id: string,
  status: DbLead['status']
): Promise<DbLead | null> {
  if (supabase) {
    const { data, error } = await supabase
      .from('leads')
      .update({ status })
      .eq('id', id)
      .select('*')
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return null;
    return {
      id: data.id,
      name: data.name,
      phone: data.phone,
      email: data.email,
      message: data.message,
      source: data.source,
      status: data.status,
      createdAt: data.created_at,
    };
  }
  const db = await ensureLocalDb();
  const item = db.leads.find((l) => l.id === id);
  if (!item) return null;
  item.status = status;
  persistLocalDb();
  return item;
}
