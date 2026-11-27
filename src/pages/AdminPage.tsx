import React, { useEffect, useMemo, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Database,
  Edit3,
  KeyRound,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import type { Product } from '../data/products';
import { formatVND } from '../data/siteContent';
import { useStore } from '../context/StoreContext';
import { apiFetch, getStoredAccessToken } from '../lib/api';

interface AdminStats {
  totalProducts: number;
  outOfStock: number;
  totalOrders: number;
  pendingOrders: number;
  revenue: number;
  totalLeads: number;
  newLeads: number;
  databaseMode: string;
}

interface AdminOrder {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  total: number;
  status: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
  paymentMethod: string;
  createdAt: string;
  items: Array<{ product: Product; quantity: number }>;
}

interface AdminLead {
  id: string;
  name: string;
  phone: string;
  message?: string;
  source: string;
  status: 'new' | 'contacted' | 'converted';
  createdAt: string;
}

const EMPTY_FORM: Partial<Product> = {
  name: '',
  price: 1500000,
  originalPrice: null,
  producer: 'Glen Moray',
  country: 'Scotland',
  abv: '40% ABV*',
  volume: '700ml',
  caskNumber: '',
  spiritType: 'Single Malt Whisky',
  image:
    'https://winecellar.vn/wp-content/uploads/2023/06/osborne-vermouth-nordesia-vermu-300x400.jpg',
  description: '',
  inStock: true,
};

export const AdminPage: React.FC = () => {
  const { authUser, authLoading, products, refreshProducts, showToast } = useStore();

  const [tab, setTab] = useState<'overview' | 'products' | 'orders' | 'leads'>('overview');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [loading, setLoading] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  // Create / Edit Product Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [form, setForm] = useState<Partial<Product>>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [sRes, oRes, lRes] = await Promise.all([
        apiFetch('/api/admin/stats'),
        apiFetch('/api/orders'),
        apiFetch('/api/leads'),
      ]);
      if (sRes.ok) {
        const sd = await sRes.json();
        setStats(sd.stats);
      }
      if (oRes.ok) {
        const od = await oRes.json();
        setOrders(od.orders || []);
      }
      if (lRes.ok) {
        const ld = await lRes.json();
        setLeads(ld.leads || []);
      }
    } catch {
      showToast('Không thể kết nối Backend API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authUser?.role === 'admin') {
      loadAdminData();
    }
  }, [authUser]);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (filterType !== 'ALL' && p.spiritType !== filterType) return false;
      if (searchTerm.trim()) {
        const q = searchTerm.trim().toLowerCase();
        return `${p.name} ${p.producer} ${p.sku}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [products, searchTerm, filterType]);

  // Decode JWT claims client-side for inspection panel
  const jwtClaims = useMemo(() => {
    const token = getStoredAccessToken();
    if (!token) return null;
    try {
      const payloadPart = token.split('.')[1];
      return JSON.parse(atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/')));
    } catch {
      return null;
    }
  }, [authUser]);

  if (authLoading) {
    return (
      <main className="wcl-container py-16 text-center text-gray-500">
        Đang xác thực phiên JWT...
      </main>
    );
  }

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  if (authUser.role !== 'admin') {
    return (
      <main className="wcl-container py-16 max-w-[540px] text-center space-y-4">
        <ShieldCheck className="w-12 h-12 text-[#be1035] mx-auto" />
        <h1 className="m-0 text-[22px] font-bold text-[#990d23]">
          403 Forbidden — Không có quyền truy cập
        </h1>
        <p className="text-[14px] text-gray-600">
          Tài khoản <strong>{authUser.email}</strong> có role <code>{authUser.role}</code>. Chỉ
          tài khoản <code>admin</code> mới được phép truy cập Admin CMS.
        </p>
        <Link
          to="/login"
          className="inline-block px-5 py-2.5 bg-[#be1035] text-white text-[13px] font-bold uppercase rounded-[4px]"
        >
          Đăng nhập bằng tài khoản Admin
        </Link>
      </main>
    );
  }

  const openCreateModal = () => {
    setEditingProduct(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setForm({ ...p });
    setModalOpen(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const url = editingProduct
        ? `/api/products/${editingProduct.id}`
        : '/api/products';
      const method = editingProduct ? 'PUT' : 'POST';
      const res = await apiFetch(url, {
        method,
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Lỗi lưu sản phẩm');

      showToast(
        editingProduct
          ? `Đã cập nhật "${data.product.name}"`
          : `Đã thêm mới "${data.product.name}"`
      );
      setModalOpen(false);
      await Promise.all([refreshProducts(), loadAdminData()]);
    } catch (err) {
      showToast((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (p: Product) => {
    if (!window.confirm(`Xóa sản phẩm "${p.name}"?`)) return;
    try {
      const res = await apiFetch(`/api/products/${p.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Không thể xóa sản phẩm');
      showToast(`Đã xóa "${p.name}"`);
      await Promise.all([refreshProducts(), loadAdminData()]);
    } catch (err) {
      showToast((err as Error).message);
    }
  };

  const handleToggleStock = async (p: Product) => {
    try {
      const res = await apiFetch(`/api/products/${p.id}`, {
        method: 'PUT',
        body: JSON.stringify({ inStock: !p.inStock }),
      });
      if (res.ok) {
        showToast(
          !p.inStock ? `Đã chuyển "${p.name}" thành Còn hàng` : `Đã đánh dấu Hết hàng`
        );
        await Promise.all([refreshProducts(), loadAdminData()]);
      }
    } catch {
      showToast('Lỗi cập nhật tồn kho');
    }
  };

  const handleOrderStatus = async (id: string, status: AdminOrder['status']) => {
    const res = await apiFetch(`/api/orders/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast(`Đã cập nhật đơn ${id} → ${status}`);
      loadAdminData();
    }
  };

  const handleLeadStatus = async (id: string, status: AdminLead['status']) => {
    const res = await apiFetch(`/api/leads/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      showToast('Đã cập nhật trạng thái khách hàng');
      loadAdminData();
    }
  };

  return (
    <main className="w-full bg-[#f8f9fa] min-h-[75vh] py-8">
      <div className="wcl-container space-y-6">
        {/* Header Bar */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#be1035]" />
              <h1 className="m-0 text-[22px] font-bold text-[#0a0a0a]">
                WINECELLAR.VN — Admin Portal (CRUD)
              </h1>
            </div>
            <p className="m-0 mt-1 text-[13px] text-gray-500">
              Đăng nhập với Bearer JWT: <strong>{authUser.email}</strong> ({authUser.role})
              {stats && (
                <>
                  {' '}
                  • DB:{' '}
                  <span className="font-semibold text-[#be1035]">{stats.databaseMode}</span>
                </>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadAdminData}
              className="px-3.5 py-2 border border-gray-300 rounded text-[13px] font-semibold flex items-center gap-1.5 hover:bg-gray-50 cursor-pointer"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              <span>Làm mới</span>
            </button>
            <button
              type="button"
              onClick={openCreateModal}
              className="px-4 py-2 bg-[#be1035] hover:bg-[#990d23] text-white rounded text-[13px] font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Thêm sản phẩm</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-gray-200 pb-2">
          {[
            { id: 'overview', label: 'Tổng quan & JWT', icon: Database },
            { id: 'products', label: `Sản phẩm (${products.length})`, icon: Package },
            { id: 'orders', label: `Đơn hàng (${orders.length})`, icon: ShoppingBag },
            { id: 'leads', label: `Khách ưu đãi (${leads.length})`, icon: Users },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as typeof tab)}
                className={`px-4 py-2 rounded-md text-[13.5px] font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#be1035] text-white'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-[#be1035]'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW + JWT INSPECTOR */}
        {tab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-lg border border-gray-200">
                <div className="text-[12.5px] text-gray-500 uppercase font-semibold">
                  Tổng sản phẩm
                </div>
                <div className="text-[28px] font-bold text-[#0a0a0a] mt-1">
                  {stats?.totalProducts ?? products.length}
                </div>
                <div className="text-[12px] text-[#be1035] mt-1">
                  {stats?.outOfStock ?? products.filter((p) => !p.inStock).length} sản phẩm hết hàng
                </div>
              </div>
              <div className="bg-white p-5 rounded-lg border border-gray-200">
                <div className="text-[12.5px] text-gray-500 uppercase font-semibold">
                  Doanh thu đơn hàng
                </div>
                <div className="text-[24px] font-bold text-[#be1035] mt-1">
                  {formatVND(stats?.revenue ?? 0)}
                </div>
                <div className="text-[12px] text-gray-500 mt-1">Không tính đơn đã hủy</div>
              </div>
              <div className="bg-white p-5 rounded-lg border border-gray-200">
                <div className="text-[12.5px] text-gray-500 uppercase font-semibold">
                  Đơn hàng
                </div>
                <div className="text-[28px] font-bold text-[#0a0a0a] mt-1">
                  {stats?.totalOrders ?? orders.length}
                </div>
                <div className="text-[12px] text-amber-600 mt-1">
                  {stats?.pendingOrders ?? 0} đơn chờ xử lý
                </div>
              </div>
              <div className="bg-white p-5 rounded-lg border border-gray-200">
                <div className="text-[12.5px] text-gray-500 uppercase font-semibold">
                  Khách đăng ký ưu đãi
                </div>
                <div className="text-[28px] font-bold text-[#0a0a0a] mt-1">
                  {stats?.totalLeads ?? leads.length}
                </div>
                <div className="text-[12px] text-emerald-600 mt-1">
                  {stats?.newLeads ?? 0} liên hệ mới
                </div>
              </div>
            </div>

            {/* JWT Bearer Token Inspector */}
            <div className="bg-white p-5 rounded-lg border border-gray-200 space-y-3">
              <div className="flex items-center gap-2 text-[15px] font-bold text-[#0a0a0a]">
                <KeyRound className="w-4 h-4 text-[#be1035]" />
                <span>JWT Bearer Token Claims (Authorization: Bearer &lt;token&gt;)</span>
              </div>
              <pre className="bg-[#111827] text-emerald-300 p-4 rounded text-[12.5px] overflow-x-auto m-0">
                {JSON.stringify(
                  {
                    authScheme: 'Bearer (HS256)',
                    databaseMode: stats?.databaseMode || 'local-json-fallback',
                    claims: jwtClaims,
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS CRUD */}
        {tab === 'products' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-200 flex flex-wrap gap-3 items-center justify-between">
              <div className="relative flex-1 min-w-[240px] max-w-[400px]">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Tìm theo tên, NSX, SKU..."
                  className="w-full h-[38px] pl-9 pr-3 border border-gray-300 rounded text-[13.5px]"
                />
              </div>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="h-[38px] px-3 border border-gray-300 rounded text-[13.5px] bg-white"
              >
                <option value="ALL">Tất cả dòng rượu</option>
                <option value="Single Malt Whisky">Single Malt Whisky</option>
                <option value="Cognac">Cognac</option>
                <option value="Rum">Rum</option>
                <option value="Gin">Gin</option>
                <option value="Vermouth">Vermouth</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-[13.5px]">
                <thead className="bg-gray-50 border-b border-gray-200 text-[12px] uppercase text-gray-600">
                  <tr>
                    <th className="py-3 px-4">Sản phẩm</th>
                    <th className="py-3 px-3">Nhà sản xuất</th>
                    <th className="py-3 px-3">Dòng</th>
                    <th className="py-3 px-3">Giá bán</th>
                    <th className="py-3 px-3">Tồn kho</th>
                    <th className="py-3 px-4 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-9 h-12 object-contain shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-[#0a0a0a]">{p.name}</div>
                            <div className="text-[11.5px] text-gray-500">
                              SKU: {p.sku} • {p.volume} • {p.abv}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3">{p.producer}</td>
                      <td className="py-3 px-3">{p.spiritType}</td>
                      <td className="py-3 px-3 font-bold text-[#be1035]">
                        {formatVND(p.price)}
                      </td>
                      <td className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => handleToggleStock(p)}
                          className={`px-2.5 py-1 rounded-full text-[11.5px] font-semibold cursor-pointer ${
                            p.inStock
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {p.inStock ? 'Còn hàng' : 'Hết hàng'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-right space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(p)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-gray-300 rounded text-[12px] hover:border-[#be1035] hover:text-[#be1035] cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          <span>Sửa</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(p)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 border border-red-200 text-red-600 rounded text-[12px] hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Xóa</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: ORDERS */}
        {tab === 'orders' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead className="bg-gray-50 border-b border-gray-200 text-[12px] uppercase text-gray-600">
                <tr>
                  <th className="py-3 px-4">Mã đơn</th>
                  <th className="py-3 px-3">Khách hàng</th>
                  <th className="py-3 px-3">Sản phẩm</th>
                  <th className="py-3 px-3">Tổng tiền</th>
                  <th className="py-3 px-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="py-3 px-4 font-bold text-[#be1035]">{o.id}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold">{o.customerName}</div>
                      <div className="text-[12px] text-gray-500">
                        {o.phone} • {o.address} ({o.city})
                      </div>
                    </td>
                    <td className="py-3 px-3 text-[12.5px]">
                      {o.items.map((it) => `${it.product?.name} ×${it.quantity}`).join(', ')}
                    </td>
                    <td className="py-3 px-3 font-bold whitespace-nowrap">{formatVND(o.total)}</td>
                    <td className="py-3 px-3">
                      <select
                        value={o.status}
                        onChange={(e) =>
                          handleOrderStatus(o.id, e.target.value as AdminOrder['status'])
                        }
                        className="h-[34px] px-2.5 border border-gray-300 rounded text-[12.5px] bg-white"
                      >
                        <option value="pending">Chờ xác nhận</option>
                        <option value="confirmed">Đã xác nhận</option>
                        <option value="shipping">Đang giao</option>
                        <option value="completed">Hoàn tất</option>
                        <option value="cancelled">Đã hủy</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 4: LEADS */}
        {tab === 'leads' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13.5px]">
              <thead className="bg-gray-50 border-b border-gray-200 text-[12px] uppercase text-gray-600">
                <tr>
                  <th className="py-3 px-4">Khách hàng</th>
                  <th className="py-3 px-3">Điện thoại</th>
                  <th className="py-3 px-3">Nhu cầu</th>
                  <th className="py-3 px-3">Nguồn</th>
                  <th className="py-3 px-3">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leads.map((l) => (
                  <tr key={l.id}>
                    <td className="py-3 px-4 font-semibold">{l.name}</td>
                    <td className="py-3 px-3 font-medium text-[#be1035]">{l.phone}</td>
                    <td className="py-3 px-3 text-gray-600">{l.message || '—'}</td>
                    <td className="py-3 px-3 text-[12px] text-gray-500">{l.source}</td>
                    <td className="py-3 px-3">
                      <select
                        value={l.status}
                        onChange={(e) =>
                          handleLeadStatus(l.id, e.target.value as AdminLead['status'])
                        }
                        className="h-[34px] px-2.5 border border-gray-300 rounded text-[12.5px] bg-white"
                      >
                        <option value="new">Mới</option>
                        <option value="contacted">Đã tư vấn</option>
                        <option value="converted">Đã chốt đơn</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Product Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55" onClick={() => setModalOpen(false)} />
          <div className="relative bg-white w-full max-w-[660px] max-h-[90vh] rounded-lg shadow-2xl z-10 flex flex-col overflow-hidden">
            <div className="bg-[#be1035] text-white px-6 py-4 flex items-center justify-between">
              <h2 className="m-0 text-[16px] font-bold uppercase text-white">
                {editingProduct ? 'Chỉnh sửa sản phẩm' : 'Thêm sản phẩm mới'}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-6 overflow-y-auto space-y-4 text-[13.5px]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Tên sản phẩm *</label>
                  <input
                    type="text"
                    required
                    value={form.name || ''}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Giá bán (VNĐ) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={form.price ?? 0}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Nhà sản xuất</label>
                  <input
                    type="text"
                    value={form.producer || ''}
                    onChange={(e) => setForm({ ...form, producer: e.target.value })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Dòng rượu</label>
                  <select
                    value={form.spiritType || 'Single Malt Whisky'}
                    onChange={(e) => setForm({ ...form, spiritType: e.target.value })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded bg-white"
                  >
                    <option value="Single Malt Whisky">Single Malt Whisky</option>
                    <option value="Cognac">Cognac</option>
                    <option value="Rum">Rum</option>
                    <option value="Gin">Gin</option>
                    <option value="Vermouth">Vermouth</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold mb-1">Quốc gia</label>
                  <input
                    type="text"
                    value={form.country || ''}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Dung tích</label>
                  <input
                    type="text"
                    value={form.volume || ''}
                    onChange={(e) => setForm({ ...form, volume: e.target.value })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Nồng độ</label>
                  <input
                    type="text"
                    value={form.abv || ''}
                    onChange={(e) => setForm({ ...form, abv: e.target.value })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">URL Hình ảnh</label>
                  <input
                    type="url"
                    value={form.image || ''}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    className="w-full h-[38px] px-3 border border-gray-300 rounded"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-semibold mb-1">Mô tả ngắn</label>
                  <textarea
                    rows={3}
                    value={form.description || ''}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full p-3 border border-gray-300 rounded"
                  />
                </div>
                <div className="sm:col-span-2 flex items-center gap-2">
                  <input
                    id="instock-check"
                    type="checkbox"
                    checked={form.inStock !== false}
                    onChange={(e) => setForm({ ...form, inStock: e.target.checked })}
                    className="accent-[#be1035]"
                  />
                  <label htmlFor="instock-check" className="font-semibold">
                    Còn hàng (hiển thị nút Thêm vào giỏ hàng)
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded font-semibold cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-[#be1035] hover:bg-[#990d23] text-white rounded font-bold uppercase cursor-pointer"
                >
                  {saving ? 'Đang lưu...' : 'Lưu sản phẩm'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};
