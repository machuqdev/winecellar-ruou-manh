import React, { createContext, useContext, useEffect, useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import {
  apiFetch,
  clearStoredTokens,
  getStoredAccessToken,
  setStoredTokens,
} from '../lib/api';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'admin' | 'customer';
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  deliveryMethod: 'delivery' | 'pickup';
  pickupStore?: string;
  paymentMethod: 'cod' | 'bank';
  note?: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  couponCode?: string;
  status?: 'pending' | 'confirmed' | 'shipping' | 'completed' | 'cancelled';
}

export type Language = 'vi' | 'en';

interface StoreContextValue {
  lang: Language;
  setLang: (l: Language) => void;
  products: Product[];
  refreshProducts: () => Promise<void>;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  addToCart: (product: Product, qty?: number, openDrawer?: boolean) => void;
  updateQty: (productId: number, qty: number) => void;
  removeFromCart: (productId: number) => void;
  clearCart: () => void;
  couponCode: string;
  setCouponCode: (code: string) => void;
  discountAmount: number;
  shippingFee: number;
  cartTotal: number;
  miniCartOpen: boolean;
  setMiniCartOpen: (v: boolean) => void;
  uuDaiOpen: boolean;
  setUuDaiOpen: (v: boolean) => void;
  storeLocatorOpen: boolean;
  setStoreLocatorOpen: (v: boolean) => void;
  ageVerified: boolean;
  acceptAgeGate: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  orders: OrderRecord[];
  placeOrder: (order: Omit<OrderRecord, 'id' | 'createdAt'>) => Promise<OrderRecord>;
  authUser: AuthUser | null;
  authLoading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
  }) => Promise<AuthUser>;
  logout: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'winecellar_clone_cart_v1';
const AGE_KEY = 'winecellar_clone_age_v1';
const LANG_KEY = 'winecellar_clone_lang_v1';
const ORDERS_KEY = 'winecellar_clone_orders_v1';
const USER_KEY = 'winecellar_clone_user_v1';

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'en' ? 'en' : 'vi';
  });

  const [products, setProducts] = useState<Product[]>(PRODUCTS);

  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [authLoading, setAuthLoading] = useState<boolean>(Boolean(getStoredAccessToken()));

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [couponCode, setCouponCode] = useState('');
  const [miniCartOpen, setMiniCartOpen] = useState(false);
  const [uuDaiOpen, setUuDaiOpen] = useState(false);
  const [storeLocatorOpen, setStoreLocatorOpen] = useState(false);
  const [ageVerified, setAgeVerified] = useState<boolean>(() => {
    return localStorage.getItem(AGE_KEY) === 'true';
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const refreshProducts = async () => {
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.products) && data.products.length > 0) {
          setProducts(data.products);
        }
      }
    } catch {
      // Keep bundled catalog when backend API is offline
    }
  };

  useEffect(() => {
    refreshProducts();
  }, []);

  useEffect(() => {
    const token = getStoredAccessToken();
    if (!token) {
      setAuthLoading(false);
      return;
    }
    apiFetch('/api/auth/me')
      .then(async (res) => {
        if (res.ok) {
          const data = await res.json();
          if (data.user) {
            const u: AuthUser = {
              id: data.user.sub || data.user.id,
              email: data.user.email,
              name: data.user.name,
              role: data.user.role,
            };
            setAuthUser(u);
            localStorage.setItem(USER_KEY, JSON.stringify(u));
          }
        } else {
          clearStoredTokens();
          localStorage.removeItem(USER_KEY);
          setAuthUser(null);
        }
      })
      .catch(() => {})
      .finally(() => setAuthLoading(false));
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  }, [orders]);

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem(LANG_KEY, l);
  };

  const acceptAgeGate = () => {
    setAgeVerified(true);
    localStorage.setItem(AGE_KEY, 'true');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const login = async (email: string, password: string): Promise<AuthUser> => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Đăng nhập thất bại');
    }
    setStoredTokens(data.accessToken, data.refreshToken);
    setAuthUser(data.user);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    showToast(`Xin chào ${data.user.name}!`);
    return data.user;
  };

  const register = async (input: {
    email: string;
    password: string;
    fullName: string;
    phone?: string;
  }): Promise<AuthUser> => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Đăng ký thất bại');
    }
    setStoredTokens(data.accessToken, data.refreshToken);
    setAuthUser(data.user);
    localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    showToast('Đăng ký tài khoản thành công!');
    return data.user;
  };

  const logout = () => {
    clearStoredTokens();
    localStorage.removeItem(USER_KEY);
    setAuthUser(null);
    showToast(lang === 'vi' ? 'Đã đăng xuất.' : 'Logged out.');
  };

  const addToCart = (product: Product, qty = 1, openDrawer = true) => {
    if (!product.inStock) {
      showToast(
        lang === 'vi'
          ? 'Sản phẩm hiện đang tạm hết hàng.'
          : 'This product is currently out of stock.'
      );
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [...prev, { product, quantity: qty }];
    });
    showToast(
      lang === 'vi'
        ? `Đã thêm "${product.name}" vào giỏ hàng`
        : `Added "${product.name}" to cart`
    );
    if (openDrawer) {
      setMiniCartOpen(true);
    }
  };

  const updateQty = (productId: number, qty: number) => {
    if (qty <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i))
    );
  };

  const removeFromCart = (productId: number) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const normalizedCoupon = couponCode.trim().toUpperCase();
  let discountAmount = 0;
  if (normalizedCoupon === 'WINECELLAR10') {
    discountAmount = Math.round(cartSubtotal * 0.1);
  } else if (normalizedCoupon === 'TET2027') {
    discountAmount = Math.min(300000, Math.round(cartSubtotal * 0.15));
  }

  const shippingFee =
    cartSubtotal === 0 || cartSubtotal >= 1000000 || normalizedCoupon === 'FREESHIP'
      ? 0
      : 35000;

  const cartTotal = Math.max(0, cartSubtotal - discountAmount + shippingFee);

  const placeOrder = async (
    orderData: Omit<OrderRecord, 'id' | 'createdAt'>
  ): Promise<OrderRecord> => {
    try {
      const res = await apiFetch('/api/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      });
      if (res.ok) {
        const data = await res.json();
        setOrders((prev) => [data.order, ...prev]);
        clearCart();
        return data.order;
      }
    } catch {
      // Fall back to local order creation
    }

    const newOrder: OrderRecord = {
      ...orderData,
      id: 'WCL-' + Math.floor(100000 + Math.random() * 900000),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        products,
        refreshProducts,
        cart,
        cartCount,
        cartSubtotal,
        addToCart,
        updateQty,
        removeFromCart,
        clearCart,
        couponCode,
        setCouponCode,
        discountAmount,
        shippingFee,
        cartTotal,
        miniCartOpen,
        setMiniCartOpen,
        uuDaiOpen,
        setUuDaiOpen,
        storeLocatorOpen,
        setStoreLocatorOpen,
        ageVerified,
        acceptAgeGate,
        toastMessage,
        showToast,
        orders,
        placeOrder,
        authUser,
        authLoading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
