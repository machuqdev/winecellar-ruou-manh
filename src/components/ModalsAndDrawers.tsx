import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle2, MapPin, Minus, Phone, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { ASSETS, SHOWROOMS, formatVND } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export const ModalsAndDrawers: React.FC = () => {
  const {
    lang,
    cart,
    cartSubtotal,
    updateQty,
    removeFromCart,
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
  } = useStore();

  const navigate = useNavigate();

  // #modalUuDai form state
  const [uuDaiName, setUuDaiName] = useState('');
  const [uuDaiPhone, setUuDaiPhone] = useState('');
  const [uuDaiSubmitted, setUuDaiSubmitted] = useState(false);

  // Store locator city filter
  const [selectedCity, setSelectedCity] = useState<string>('ALL');

  const handleUuDaiSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uuDaiName.trim() || !uuDaiPhone.trim()) {
      showToast(
        lang === 'vi'
          ? 'Vui lòng nhập đầy đủ Họ và Tên và Số điện thoại.'
          : 'Please enter your name and phone number.'
      );
      return;
    }
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: uuDaiName.trim(),
          phone: uuDaiPhone.trim(),
          source: 'modal_uu_dai',
        }),
      });
    } catch {
      // Offline fallback still shows confirmation
    }
    setUuDaiSubmitted(true);
    showToast(
      lang === 'vi'
        ? 'Đăng ký nhận ưu đãi thành công! WINECELLAR.VN sẽ liên hệ sớm.'
        : 'Subscribed successfully! We will contact you shortly.'
    );
  };

  return (
    <>
      {/* 1. Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-16 left-6 z-[70] bg-[#0a0a0a] text-white px-4 py-3 rounded-md shadow-xl flex items-center gap-2.5 text-[13.5px] max-w-[360px]">
          <CheckCircle2 className="w-4 h-4 text-[#b4975a] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 2. Slide-Over Off-Canvas Mini Cart Drawer (360px matching Flatsome) */}
      {miniCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMiniCartOpen(false)}
          />
          <div className="relative w-[360px] max-w-[92vw] bg-white h-full z-10 shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
              <h3 className="m-0 text-[16px] font-bold uppercase tracking-wide text-[#0a0a0a]">
                {lang === 'vi' ? 'GIỎ HÀNG' : 'SHOPPING CART'}
              </h3>
              <button
                type="button"
                onClick={() => setMiniCartOpen(false)}
                className="p-1 text-gray-500 hover:text-[#be1035] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                <ShoppingBag className="w-12 h-12 text-gray-300 mb-3" />
                <p className="text-[14px] text-gray-500 mb-4">
                  {lang === 'vi'
                    ? 'Chưa có sản phẩm nào trong giỏ hàng.'
                    : 'No products in the cart.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setMiniCartOpen(false);
                    navigate('/ruou-manh-cao-cap');
                  }}
                  className="px-5 py-2.5 bg-[#be1035] text-white text-[12.5px] font-semibold uppercase rounded-[4px] hover:bg-[#990d23] cursor-pointer"
                >
                  {lang === 'vi' ? 'QUAY TRỞ LẠI CỬA HÀNG' : 'RETURN TO SHOP'}
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto divide-y divide-gray-100 px-5 py-2">
                  {cart.map(({ product, quantity }) => (
                    <div key={product.id} className="flex gap-3 py-3.5 items-start">
                      <Link
                        to={`/san-pham/${product.slug}`}
                        onClick={() => setMiniCartOpen(false)}
                        className="w-14 h-18 shrink-0 flex items-center justify-center border border-gray-100 rounded p-1"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <Link
                          to={`/san-pham/${product.slug}`}
                          onClick={() => setMiniCartOpen(false)}
                          className="text-[13px] font-semibold text-[#0a0a0a] hover:text-[#be1035] line-clamp-2"
                        >
                          {product.name}
                        </Link>
                        <div className="text-[12.5px] font-bold text-[#be1035] mt-1">
                          {formatVND(product.price)}
                        </div>
                        <div className="flex items-center justify-between mt-2">
                          <div className="inline-flex items-center border border-gray-300 rounded">
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, quantity - 1)}
                              className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-[12.5px] font-medium">{quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQty(product.id, quantity + 1)}
                              className="w-6 h-6 flex items-center justify-center hover:bg-gray-100 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(product.id)}
                            className="text-gray-400 hover:text-[#be1035] p-1 cursor-pointer"
                            aria-label="Xóa"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Free shipping bar */}
                <div className="px-5 py-2.5 bg-[#fbf8f2] border-t border-[#e6dac3] text-[12px]">
                  {cartSubtotal >= 1000000 ? (
                    <span className="text-emerald-700 font-medium">
                      ✓{' '}
                      {lang === 'vi'
                        ? 'Đơn hàng của bạn được MIỄN PHÍ GIAO HÀNG nội thành!'
                        : 'Your order qualifies for FREE inner-city shipping!'}
                    </span>
                  ) : (
                    <span className="text-[#2d2b2b]">
                      {lang === 'vi' ? 'Mua thêm ' : 'Add '}
                      <strong className="text-[#be1035]">
                        {formatVND(1000000 - cartSubtotal)}
                      </strong>{' '}
                      {lang === 'vi' ? 'để được miễn phí giao hàng' : 'more for free shipping'}
                    </span>
                  )}
                </div>

                {/* Actions */}
                <div className="p-5 border-t border-gray-200 space-y-2.5 bg-white">
                  <div className="flex items-center justify-between text-[15px] font-bold">
                    <span>{lang === 'vi' ? 'Tạm tính:' : 'Subtotal:'}</span>
                    <span className="text-[#be1035]">{formatVND(cartSubtotal)}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMiniCartOpen(false);
                        navigate('/cart');
                      }}
                      className="py-2.5 border border-[#be1035] text-[#be1035] hover:bg-[#fbf8f2] text-[12.5px] font-bold uppercase rounded-[4px] cursor-pointer"
                    >
                      {lang === 'vi' ? 'XEM GIỎ HÀNG' : 'VIEW CART'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMiniCartOpen(false);
                        navigate('/checkout');
                      }}
                      className="py-2.5 bg-[#be1035] hover:bg-[#990d23] text-white text-[12.5px] font-bold uppercase rounded-[4px] cursor-pointer"
                    >
                      {lang === 'vi' ? 'THANH TOÁN' : 'CHECKOUT'}
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* 3. #modalUuDai Crimson Promotion Modal */}
      {uuDaiOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55" onClick={() => setUuDaiOpen(false)} />
          <div className="relative w-full max-w-[540px] bg-[#990d23] text-white rounded-md shadow-2xl p-7 z-10">
            <button
              type="button"
              onClick={() => setUuDaiOpen(false)}
              className="absolute right-3.5 top-3.5 text-white/80 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-5">
              <img src={ASSETS.logoGold} alt="WINECELLAR.VN" className="h-12 mx-auto mb-3 object-contain" />
              <p className="m-0 text-[15px] font-medium">
                Vui lòng để lại thông tin của bạn.
              </p>
              <p className="m-0 text-[15px] font-semibold text-[#f3d999]">
                WINECELLAR.VN sẽ gửi ưu đãi cho quý khách
              </p>
            </div>

            {uuDaiSubmitted ? (
              <div className="bg-white/10 rounded p-5 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#f3d999] mx-auto" />
                <p className="font-semibold text-[15px]">
                  Cảm ơn {uuDaiName}! Chuyên viên tư vấn WINECELLAR.VN sẽ liên hệ qua số{' '}
                  {uuDaiPhone}.
                </p>
                <p className="text-[13px] text-white/85">
                  Mã ưu đãi dành riêng cho bạn: <strong className="text-[#f3d999]">WINECELLAR10</strong> (Giảm 10%)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setUuDaiSubmitted(false);
                    setUuDaiName('');
                    setUuDaiPhone('');
                    setUuDaiOpen(false);
                  }}
                  className="px-5 py-2 bg-white text-[#990d23] font-bold text-[13px] rounded-[4px] cursor-pointer"
                >
                  ĐÓNG
                </button>
              </div>
            ) : (
              <form onSubmit={handleUuDaiSubmit} className="space-y-3.5">
                <input
                  type="text"
                  value={uuDaiName}
                  onChange={(e) => setUuDaiName(e.target.value)}
                  placeholder="Họ và Tên (bắt buộc)"
                  className="w-full h-[42px] px-4 rounded bg-white text-[#0a0a0a] text-[14px] focus:outline-none"
                  required
                />
                <input
                  type="tel"
                  value={uuDaiPhone}
                  onChange={(e) => setUuDaiPhone(e.target.value)}
                  placeholder="Số điện thoại (bắt buộc)"
                  className="w-full h-[42px] px-4 rounded bg-white text-[#0a0a0a] text-[14px] focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  className="w-full h-[42px] bg-[#b4975a] hover:bg-[#a18448] text-white font-bold uppercase text-[13.5px] rounded-[4px] tracking-wide cursor-pointer transition-colors"
                >
                  Nhận ưu đãi
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* 4. Store Locator Modal */}
      {storeLocatorOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/55"
            onClick={() => setStoreLocatorOpen(false)}
          />
          <div className="relative w-full max-w-[760px] max-h-[85vh] bg-white rounded-md shadow-2xl z-10 flex flex-col overflow-hidden">
            <div className="bg-[#be1035] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5" />
                <h3 className="m-0 text-[16px] font-bold uppercase text-white">
                  HỆ THỐNG HẦM RƯỢU VANG WINECELLAR.VN TOÀN QUỐC
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setStoreLocatorOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* City Tabs */}
            <div className="px-6 py-3 border-b border-gray-200 flex flex-wrap gap-2 bg-[#fbf8f2]">
              <button
                type="button"
                onClick={() => setSelectedCity('ALL')}
                className={`px-3 py-1 rounded text-[12.5px] font-semibold cursor-pointer ${
                  selectedCity === 'ALL'
                    ? 'bg-[#be1035] text-white'
                    : 'bg-white border border-gray-300 text-[#2d2b2b]'
                }`}
              >
                Tất cả (11)
              </button>
              {SHOWROOMS.map((g) => (
                <button
                  key={g.city}
                  type="button"
                  onClick={() => setSelectedCity(g.city)}
                  className={`px-3 py-1 rounded text-[12.5px] font-semibold cursor-pointer ${
                    selectedCity === g.city
                      ? 'bg-[#be1035] text-white'
                      : 'bg-white border border-gray-300 text-[#2d2b2b]'
                  }`}
                >
                  {g.city}
                </button>
              ))}
            </div>

            <div className="p-6 overflow-y-auto space-y-5">
              {SHOWROOMS.filter((g) => selectedCity === 'ALL' || g.city === selectedCity).map(
                (group) => (
                  <div key={group.city}>
                    <h4 className="m-0 mb-2.5 text-[14px] font-bold text-[#be1035] uppercase">
                      {group.city}
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {group.stores.map((st) => (
                        <div
                          key={st.tel}
                          className="p-3.5 rounded border border-gray-200 hover:border-[#be1035] transition-colors flex flex-col justify-between"
                        >
                          <p className="m-0 text-[13.5px] font-medium text-[#0a0a0a]">
                            {st.address}
                          </p>
                          <a
                            href={`tel:${st.tel}`}
                            className="inline-flex items-center gap-1.5 mt-2 text-[13px] font-bold text-[#be1035] hover:underline"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            <span>{st.phone}</span>
                          </a>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* 5. Age Gate 18+ Modal (Shown once per browser unless verified) */}
      {!ageVerified && (
        <div
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(rgba(153,13,35,0.88), rgba(100,8,22,0.94)), url(${ASSETS.ageGateBg})`,
          }}
        >
          <div className="bg-white/95 backdrop-blur-sm max-w-[460px] w-full rounded-lg shadow-2xl p-8 text-center border border-[#e6dac3]">
            <div className="w-16 h-16 rounded-full bg-[#be1035] text-white font-bold text-[20px] flex items-center justify-center mx-auto mb-4 border-2 border-[#b4975a]">
              18+
            </div>
            <h2 className="m-0 text-[20px] font-bold text-[#990d23] mb-2">
              WINECELLAR.VN — XÁC NHẬN ĐỘ TUỔI
            </h2>
            <p className="text-[14px] text-[#2d2b2b] leading-relaxed mb-6">
              Sản phẩm tại WINECELLAR.VN dành cho người từ đủ 18 tuổi trở lên. Vui lòng thưởng thức
              có trách nhiệm và không lái xe sau khi uống rượu, bia.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={acceptAgeGate}
                className="px-6 py-2.5 bg-[#be1035] hover:bg-[#990d23] text-white font-bold text-[13.5px] uppercase rounded-[4px] cursor-pointer transition-colors"
              >
                Tôi đã đủ 18 tuổi
              </button>
              <a
                href="https://www.google.com"
                className="px-6 py-2.5 border border-gray-300 text-gray-600 hover:bg-gray-100 font-semibold text-[13.5px] uppercase rounded-[4px]"
              >
                Chưa đủ 18 tuổi
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
