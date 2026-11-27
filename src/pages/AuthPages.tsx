import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { KeyRound, Lock, Mail, Phone, ShieldCheck, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const LoginPage: React.FC = () => {
  const { login } = useStore();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const user = await login(email, password);
      navigate(user.role === 'admin' ? '/admin' : '/ruou-manh-cao-cap');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (role: 'admin' | 'customer') => {
    if (role === 'admin') {
      setEmail('admin@winecellar.vn');
      setPassword('Admin@123');
    } else {
      setEmail('customer@winecellar.vn');
      setPassword('Customer@123');
    }
  };

  return (
    <main className="w-full bg-[#fbf8f2] py-12 px-4">
      <div className="max-w-[460px] mx-auto bg-white rounded-lg shadow-md border border-[#e6dac3] p-7 space-y-5">
        <div className="text-center space-y-1.5">
          <div className="w-12 h-12 rounded-full bg-[#be1035] text-white flex items-center justify-center mx-auto">
            <KeyRound className="w-5 h-5" />
          </div>
          <h1 className="m-0 text-[22px] font-bold text-[#990d23]">Đăng Nhập Hệ Thống</h1>
          <p className="m-0 text-[13px] text-gray-500">
            Xác thực JWT Bearer Token (HS256) • WINECELLAR.VN
          </p>
        </div>

        {error && (
          <div className="p-3 rounded bg-red-50 border border-red-200 text-[13px] text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[13px] font-semibold mb-1">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@winecellar.vn"
                className="w-full h-[40px] pl-9 pr-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#be1035]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-1">Mật khẩu</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-[40px] pl-9 pr-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#be1035]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[42px] bg-[#be1035] hover:bg-[#990d23] text-white font-bold uppercase text-[13.5px] rounded-[4px] cursor-pointer transition-colors disabled:opacity-60"
          >
            {loading ? 'Đang xác thực...' : 'Đăng nhập'}
          </button>
        </form>

        {/* Quick Demo Accounts */}
        <div className="pt-3 border-t border-gray-200 space-y-2">
          <p className="m-0 text-[12px] text-gray-500 font-semibold uppercase">
            Tài khoản kiểm thử nhanh:
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => fillDemo('admin')}
              className="py-2 px-3 border border-[#be1035] text-[#be1035] hover:bg-[#fbf8f2] rounded text-[12px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Demo</span>
            </button>
            <button
              type="button"
              onClick={() => fillDemo('customer')}
              className="py-2 px-3 border border-gray-300 text-gray-700 hover:bg-gray-50 rounded text-[12px] font-semibold flex items-center justify-center gap-1 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Customer Demo</span>
            </button>
          </div>
          <p className="m-0 text-[11.5px] text-gray-500">
            Admin: <code>admin@winecellar.vn</code> / <code>Admin@123</code>
          </p>
        </div>

        <p className="m-0 text-center text-[13px] text-gray-600">
          Chưa có tài khoản?{' '}
          <Link to="/register" className="font-semibold text-[#be1035] hover:underline">
            Đăng ký ngay
          </Link>
        </p>
      </div>
    </main>
  );
};

export const RegisterPage: React.FC = () => {
  const { register } = useStore();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await register({ fullName, phone, email, password });
      navigate('/ruou-manh-cao-cap');
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="w-full bg-[#fbf8f2] py-12 px-4">
      <div className="max-w-[460px] mx-auto bg-white rounded-lg shadow-md border border-[#e6dac3] p-7 space-y-5">
        <div className="text-center space-y-1">
          <h1 className="m-0 text-[22px] font-bold text-[#990d23]">Đăng Ký Tài Khoản</h1>
          <p className="m-0 text-[13px] text-gray-500">
            Thành viên WINECELLAR.VN • Tích điểm & Theo dõi đơn hàng
          </p>
        </div>

        {error && (
          <div className="p-3 rounded bg-red-50 border border-red-200 text-[13px] text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-[13px] font-semibold mb-1">Họ và Tên</label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Nguyễn Văn A"
                className="w-full h-[40px] pl-9 pr-3 border border-gray-300 rounded text-[14px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-1">Số điện thoại</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="094 669 8008"
                className="w-full h-[40px] pl-9 pr-3 border border-gray-300 rounded text-[14px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-1">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full h-[40px] pl-9 pr-3 border border-gray-300 rounded text-[14px]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-semibold mb-1">Mật khẩu (≥ 6 ký tự)</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-[40px] pl-9 pr-3 border border-gray-300 rounded text-[14px]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full h-[42px] bg-[#be1035] hover:bg-[#990d23] text-white font-bold uppercase text-[13.5px] rounded-[4px] cursor-pointer disabled:opacity-60"
          >
            {loading ? 'Đang tạo tài khoản...' : 'Tạo tài khoản'}
          </button>
        </form>

        <p className="m-0 text-center text-[13px] text-gray-600">
          Đã có tài khoản?{' '}
          <Link to="/login" className="font-semibold text-[#be1035] hover:underline">
            Đăng nhập
          </Link>
        </p>
      </div>
    </main>
  );
};
