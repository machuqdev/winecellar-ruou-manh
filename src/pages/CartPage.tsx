import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatVND } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export const CartPage: React.FC = () => {
  const {
    lang,
    cart,
    cartSubtotal,
    updateQty,
    removeFromCart,
    couponCode,
    setCouponCode,
    discountAmount,
    shippingFee,
    cartTotal,
    showToast,
  } = useStore();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState(couponCode);

  const applyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'WINECELLAR10' || code === 'TET2027' || code === 'FREESHIP') {
      setCouponCode(code);
      showToast(`Đã áp dụng mã ưu đãi "${code}" thành công!`);
    } else {
      showToast('Mã ưu đãi không hợp lệ. Thử: WINECELLAR10, TET2027 hoặc FREESHIP');
    }
  };

  if (cart.length === 0) {
    return (
      <main className="w-full bg-white py-16">
        <div className="wcl-container text-center max-w-[600px]">
          <p className="text-[16px] text-[#2d2b2b] mb-6">
            {lang === 'vi'
              ? 'Chưa có sản phẩm nào trong giỏ hàng.'
              : 'Your cart is currently empty.'}
          </p>
          <Link
            to="/ruou-manh-cao-cap"
            className="inline-block px-6 py-3 bg-[#be1035] hover:bg-[#990d23] text-white font-bold uppercase text-[13.5px] rounded-[4px] transition-colors"
          >
            {lang === 'vi' ? 'QUAY TRỞ LẠI CỬA HÀNG' : 'RETURN TO SHOP'}
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full bg-white py-8">
      <div className="wcl-container">
        <h1 className="text-[26px] font-bold text-[#0a0a0a] mb-6">
          {lang === 'vi' ? 'Giỏ hàng của bạn' : 'Shopping Cart'}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Cart Items Table */}
          <div className="lg:col-span-8">
            <div className="overflow-x-auto border border-[#ececec] rounded">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#f8f8f8] border-b border-[#ececec] text-[12.5px] uppercase text-[#0a0a0a]">
                  <tr>
                    <th className="py-3 px-4">Sản phẩm</th>
                    <th className="py-3 px-3">Giá</th>
                    <th className="py-3 px-3">Số lượng</th>
                    <th className="py-3 px-3 text-right">Tạm tính</th>
                    <th className="py-3 px-2" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ececec] text-[14px]">
                  {cart.map(({ product, quantity }) => (
                    <tr key={product.id}>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-3">
                          <Link
                            to={`/san-pham/${product.slug}`}
                            className="w-14 h-16 shrink-0 flex items-center justify-center"
                          >
                            <img
                              src={product.image}
                              alt={product.name}
                              className="max-h-full max-w-full object-contain"
                            />
                          </Link>
                          <div>
                            <Link
                              to={`/san-pham/${product.slug}`}
                              className="font-semibold text-[#0a0a0a] hover:text-[#be1035]"
                            >
                              {product.name}
                            </Link>
                            <div className="text-[12px] text-gray-500">{product.producer}</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-3 font-medium whitespace-nowrap">
                        {formatVND(product.price)}
                      </td>
                      <td className="py-4 px-3">
                        <div className="inline-flex items-center border border-gray-300 rounded">
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, quantity - 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-[13px] font-semibold">{quantity}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(product.id, quantity + 1)}
                            className="w-7 h-7 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                      <td className="py-4 px-3 text-right font-bold text-[#be1035] whitespace-nowrap">
                        {formatVND(product.price * quantity)}
                      </td>
                      <td className="py-4 px-2 text-right">
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          className="text-gray-400 hover:text-[#be1035] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/ruou-manh-cao-cap"
                className="px-4 py-2 border border-[#be1035] text-[#be1035] hover:bg-[#fbf8f2] text-[13px] font-bold uppercase rounded-[4px]"
              >
                ← Tiếp tục xem sản phẩm
              </Link>
            </div>
          </div>

          {/* Cart Totals */}
          <div className="lg:col-span-4 space-y-4">
            <div className="border-2 border-[#ececec] rounded p-5 space-y-4">
              <h2 className="m-0 text-[16px] font-bold uppercase text-[#0a0a0a] border-b border-[#ececec] pb-3">
                Cộng giỏ hàng
              </h2>

              <div className="space-y-2.5 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tạm tính</span>
                  <span className="font-semibold">{formatVND(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Giảm giá ({couponCode})</span>
                    <span className="font-semibold">-{formatVND(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Phí giao hàng</span>
                  <span className="font-semibold">
                    {shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between text-[17px] font-bold pt-3 border-t border-[#ececec]">
                  <span>Tổng cộng</span>
                  <span className="text-[#be1035]">{formatVND(cartTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => navigate('/checkout')}
                className="w-full py-3 bg-[#be1035] hover:bg-[#990d23] text-white font-bold uppercase text-[13.5px] rounded-[4px] cursor-pointer transition-colors"
              >
                TIẾN HÀNH THANH TOÁN
              </button>

              {/* Coupon Form */}
              <form onSubmit={applyCoupon} className="pt-3 border-t border-[#ececec] space-y-2">
                <label className="block text-[13px] font-semibold text-[#0a0a0a]">
                  Phiếu ưu đãi (Gợi ý: WINECELLAR10)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Mã ưu đãi..."
                    className="flex-1 h-[38px] px-3 border border-gray-300 rounded text-[13px] focus:outline-none focus:border-[#be1035]"
                  />
                  <button
                    type="submit"
                    className="px-4 h-[38px] bg-gray-100 hover:bg-gray-200 border border-gray-300 text-[12.5px] font-bold uppercase rounded-[4px] cursor-pointer"
                  >
                    Áp dụng
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
