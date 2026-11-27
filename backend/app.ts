import './env.js';
import express, { type Request, type Response } from 'express';
import cors from 'cors';
import {
  authenticateBearer,
  hashPassword,
  optionalBearer,
  requireRole,
  signAccessToken,
  signRefreshToken,
  verifyJwtToken,
  verifyPassword,
  type AuthenticatedRequest,
} from './auth.js';
import {
  createLead,
  createOrder,
  createProduct,
  createUser,
  deleteProduct,
  findUserByEmail,
  getProductBySlugOrId,
  isSupabaseEnabled,
  listLeads,
  listOrders,
  listProducts,
  updateLeadStatus,
  updateOrderStatus,
  updateProduct,
} from './db.js';

export const app = express();

app.use(cors());
app.use(express.json({ limit: '2mb' }));

// === HEALTH ===
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    ok: true,
    database: isSupabaseEnabled ? 'supabase-postgres' : 'local-json-fallback',
    auth: 'jwt-bearer-hs256',
    timestamp: new Date().toISOString(),
  });
});

// === AUTHENTICATION (JWT BEARER) ===
app.post('/api/auth/register', async (req: Request, res: Response) => {
  try {
    const { email, password, fullName, phone } = req.body || {};
    if (!email || !password || !fullName) {
      res.status(400).json({ error: 'Vui lòng nhập email, mật khẩu và họ tên.' });
      return;
    }
    if (String(password).length < 6) {
      res.status(400).json({ error: 'Mật khẩu phải có ít nhất 6 ký tự.' });
      return;
    }

    const existing = await findUserByEmail(String(email));
    if (existing) {
      res.status(409).json({ error: 'Email đã tồn tại trong hệ thống.' });
      return;
    }

    const passwordHash = await hashPassword(String(password));
    const user = await createUser({
      email: String(email),
      passwordHash,
      fullName: String(fullName),
      phone: phone ? String(phone) : undefined,
      role: 'customer',
    });

    const tokenUser = {
      id: user.id,
      email: user.email,
      name: user.fullName,
      role: user.role,
    };
    const [accessToken, refreshToken] = await Promise.all([
      signAccessToken(tokenUser),
      signRefreshToken(tokenUser),
    ]);

    res.status(201).json({
      tokenType: 'Bearer',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.fullName,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.post('/api/auth/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      res.status(400).json({ error: 'Vui lòng nhập email và mật khẩu.' });
      return;
    }

    const user = await findUserByEmail(String(email));
    if (!user) {
      res.status(401).json({ error: 'Email hoặc mật khẩu không chính xác.' });
      return;
    }

    const valid = await verifyPassword(String(password), user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: 'Email hoặc mật khẩu không chính xác.' });
      return;
    }

    const tokenUser = {
      id: user.id,
      email: user.email,
      name: user.fullName,
      role: user.role,
    };
    const [accessToken, refreshToken] = await Promise.all([
      signAccessToken(tokenUser),
      signRefreshToken(tokenUser),
    ]);

    res.json({
      tokenType: 'Bearer',
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.fullName,
        phone: user.phone,
        role: user.role,
      },
    });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.post('/api/auth/refresh', async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body || {};
    if (!refreshToken) {
      res.status(400).json({ error: 'Missing refreshToken' });
      return;
    }
    const payload = await verifyJwtToken(String(refreshToken));
    if (payload.token_type !== 'refresh') {
      res.status(401).json({ error: 'Invalid refresh token' });
      return;
    }
    const accessToken = await signAccessToken({
      id: payload.sub,
      email: payload.email,
      name: payload.name,
      role: payload.role,
    });
    res.json({ tokenType: 'Bearer', accessToken });
  } catch {
    res.status(401).json({ error: 'Refresh token is invalid or expired' });
  }
});

app.get('/api/auth/me', authenticateBearer, (req: AuthenticatedRequest, res: Response) => {
  res.json({ user: req.user });
});

// === PRODUCTS (Public Read + Admin CRUD) ===
app.get('/api/products', async (req: Request, res: Response) => {
  try {
    let items = await listProducts();
    const {
      minPrice,
      maxPrice,
      producer,
      volume,
      cask,
      spiritType,
      category,
      search,
      sort,
    } = req.query;

    if (minPrice !== undefined && minPrice !== '') {
      items = items.filter((p) => p.price >= Number(minPrice));
    }
    if (maxPrice !== undefined && maxPrice !== '') {
      items = items.filter((p) => p.price <= Number(maxPrice));
    }
    if (producer) {
      items = items.filter((p) => p.producerSlug === String(producer));
    }
    if (volume) {
      items = items.filter(
        (p) => p.volume.toLowerCase() === String(volume).toLowerCase()
      );
    }
    if (cask) {
      items = items.filter((p) => p.caskNumber === String(cask));
    }
    if (spiritType) {
      items = items.filter((p) => p.spiritType === String(spiritType));
    }
    if (category) {
      items = items.filter((p) => p.categories.includes(String(category)));
    }
    if (search) {
      const q = String(search).trim().toLowerCase();
      items = items.filter((p) =>
        `${p.name} ${p.producer} ${p.country} ${p.spiritType} ${p.description}`
          .toLowerCase()
          .includes(q)
      );
    }

    const sortKey = String(sort || 'price_asc');
    items = [...items].sort((a, b) => {
      if (sortKey === 'price_desc') return b.price - a.price || a.sortIndex - b.sortIndex;
      if (sortKey === 'newest') return b.id - a.id;
      if (sortKey === 'popularity') return b.votes - a.votes || a.sortIndex - b.sortIndex;
      if (sortKey === 'sale') return (b.onSale ? 1 : 0) - (a.onSale ? 1 : 0) || a.price - b.price;
      return a.price - b.price || a.sortIndex - b.sortIndex;
    });

    res.json({ total: items.length, products: items });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.get('/api/products/:slugOrId', async (req: Request, res: Response) => {
  try {
    const product = await getProductBySlugOrId(String(req.params.slugOrId));
    if (!product) {
      res.status(404).json({ error: 'Product not found' });
      return;
    }
    res.json({ product });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.post(
  '/api/products',
  authenticateBearer,
  requireRole('admin'),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const body = req.body || {};
      if (!body.name || body.price === undefined) {
        res.status(400).json({ error: 'Tên sản phẩm và giá là bắt buộc.' });
        return;
      }
      const slug =
        body.slug ||
        String(body.name)
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '') +
          '-' +
          Date.now().toString().slice(-4);

      const producerName = String(body.producer || 'WINECELLAR Selection');
      const producerSlug =
        body.producerSlug ||
        producerName
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-|-$/g, '');

      const created = await createProduct({
        name: String(body.name),
        slug,
        originalUrl: body.originalUrl || '',
        image:
          body.image ||
          'https://winecellar.vn/wp-content/uploads/2023/06/osborne-vermouth-nordesia-vermu-300x400.jpg',
        price: Number(body.price),
        originalPrice: body.originalPrice ? Number(body.originalPrice) : null,
        producer: producerName,
        producerSlug,
        country: String(body.country || 'Scotland'),
        abv: String(body.abv || '40% ABV*'),
        volume: String(body.volume || '700ml'),
        caskNumber: body.caskNumber ? String(body.caskNumber) : null,
        description: String(body.description || ''),
        inStock: body.inStock !== false,
        badge: body.inStock === false ? 'Hết hàng' : body.badge || null,
        onSale: Boolean(body.onSale),
        categories: Array.isArray(body.categories) ? body.categories : ['ruou-manh-cao-cap'],
        spiritType: String(body.spiritType || 'Single Malt Whisky'),
        sku: String(body.sku || 'RM/' + Math.floor(1000 + Math.random() * 9000)),
        rating: Number(body.rating || 5),
        votes: Number(body.votes || 1),
        sortIndex: 0,
      });

      res.status(201).json({ product: created });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
);

app.put(
  '/api/products/:id',
  authenticateBearer,
  requireRole('admin'),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isFinite(id)) {
        res.status(400).json({ error: 'Invalid product ID' });
        return;
      }
      const patch = { ...(req.body || {}) };
      if (patch.inStock === false) {
        patch.badge = 'Hết hàng';
      } else if (patch.inStock === true && patch.badge === 'Hết hàng') {
        patch.badge = null;
      }
      const updated = await updateProduct(id, patch);
      if (!updated) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json({ product: updated });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
);

app.delete(
  '/api/products/:id',
  authenticateBearer,
  requireRole('admin'),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const id = Number(req.params.id);
      const ok = await deleteProduct(id);
      if (!ok) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }
      res.json({ deleted: true, id });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
);

// === ORDERS ===
app.post('/api/orders', optionalBearer, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const b = req.body || {};
    if (!b.customerName || !b.phone || !b.address || !Array.isArray(b.items)) {
      res.status(400).json({ error: 'Thiếu thông tin đặt hàng.' });
      return;
    }
    const created = await createOrder({
      userId: req.user?.sub || null,
      customerName: String(b.customerName),
      phone: String(b.phone),
      email: b.email ? String(b.email) : undefined,
      city: String(b.city || 'Hà Nội'),
      address: String(b.address),
      deliveryMethod: b.deliveryMethod === 'pickup' ? 'pickup' : 'delivery',
      pickupStore: b.pickupStore ? String(b.pickupStore) : undefined,
      paymentMethod: b.paymentMethod === 'bank' ? 'bank' : 'cod',
      note: b.note ? String(b.note) : undefined,
      items: b.items,
      subtotal: Number(b.subtotal || 0),
      discount: Number(b.discount || 0),
      shippingFee: Number(b.shippingFee || 0),
      total: Number(b.total || 0),
      couponCode: b.couponCode ? String(b.couponCode) : undefined,
    });
    res.status(201).json({ order: created });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.get('/api/orders', authenticateBearer, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const orders =
      req.user?.role === 'admin' ? await listOrders() : await listOrders(req.user?.sub);
    res.json({ orders });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.patch(
  '/api/orders/:id',
  authenticateBearer,
  requireRole('admin'),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { status } = req.body || {};
      const allowed = ['pending', 'confirmed', 'shipping', 'completed', 'cancelled'];
      if (!allowed.includes(status)) {
        res.status(400).json({ error: 'Invalid order status' });
        return;
      }
      const updated = await updateOrderStatus(String(req.params.id), status);
      if (!updated) {
        res.status(404).json({ error: 'Order not found' });
        return;
      }
      res.json({ order: updated });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
);

// === LEADS ===
app.post('/api/leads', async (req: Request, res: Response) => {
  try {
    const { name, phone, email, message, source } = req.body || {};
    if (!name || !phone) {
      res.status(400).json({ error: 'Họ tên và số điện thoại là bắt buộc.' });
      return;
    }
    const lead = await createLead({
      name: String(name),
      phone: String(phone),
      email: email ? String(email) : undefined,
      message: message ? String(message) : undefined,
      source: String(source || 'modal_uu_dai'),
    });
    res.status(201).json({ lead });
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.get(
  '/api/leads',
  authenticateBearer,
  requireRole('admin'),
  async (_req: AuthenticatedRequest, res: Response) => {
    try {
      const leads = await listLeads();
      res.json({ leads });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
);

app.patch(
  '/api/leads/:id',
  authenticateBearer,
  requireRole('admin'),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { status } = req.body || {};
      const allowed = ['new', 'contacted', 'converted'];
      if (!allowed.includes(status)) {
        res.status(400).json({ error: 'Invalid lead status' });
        return;
      }
      const updated = await updateLeadStatus(String(req.params.id), status);
      if (!updated) {
        res.status(404).json({ error: 'Lead not found' });
        return;
      }
      res.json({ lead: updated });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
);

// === ADMIN STATS ===
app.get(
  '/api/admin/stats',
  authenticateBearer,
  requireRole('admin'),
  async (_req: AuthenticatedRequest, res: Response) => {
    try {
      const [products, orders, leads] = await Promise.all([
        listProducts(),
        listOrders(),
        listLeads(),
      ]);
      const revenue = orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + o.total, 0);
      res.json({
        stats: {
          totalProducts: products.length,
          outOfStock: products.filter((p) => !p.inStock).length,
          totalOrders: orders.length,
          pendingOrders: orders.filter((o) => o.status === 'pending').length,
          revenue,
          totalLeads: leads.length,
          newLeads: leads.filter((l) => l.status === 'new').length,
          databaseMode: isSupabaseEnabled ? 'supabase-postgres' : 'local-json-fallback',
        },
      });
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
);
