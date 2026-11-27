import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, MapPin, Truck } from 'lucide-react';
import { SHOWROOMS, formatVND } from '../data/siteContent';
import { type OrderRecord, useStore } from '../context/StoreContext';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    discountAmount,
    shippingFee,
    cartTotal,
    couponCode,
    placeOrder,
    showToast,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Hà Nội');
  const [address, setAddress] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [pickupStore, setPickupStore] = useState(SHOWROOMS[0].stores[0].address);
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bank'>('cod');
  const [note, setNote] = useState('');
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || (deliveryMethod === 'delivery' && !address.trim())) {
      showToast('Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng.');
      return;
    }
    const order = await placeOrder({
      customerName,
      phone,
      email,
      city,
      address: deliveryMethod === 'pickup' ? pickupStore : address,
      deliveryMethod,
      pickupStore: deliveryMethod === 'pickup' ? pickupStore : undefined,
      paymentMethod,
      note,
      items: cart,
      subtotal: cartSubtotal,
      discount: discountAmount,
      shippingFee,
      total: cartTotal,
      couponCode: couponCode || undefined,
    });
    setCompletedOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (completedOrder) {
    return (
      <main className="w-full bg-white py-10">
        <div className="wcl-container max-w-[740px]">
          <div className="border border-[#e6dac3] bg-[#fbf8f2] rounded-lg p-7 space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-9 h-9 text-emerald-600 shrink-0" />
              <div>
                <h1 className="m-0 text-[22px] font-bold text-[#990d23]">
                  Đặt hàng thành công — Mã đơn {completedOrder.id}
                </h1>
                <p className="m-0 text-[13.5px] text-gray-600">
                  Cảm ơn {completedOrder.customerName}! Chuyên viên WINECELLAR.VN sẽ gọi xác nhận qua
                  số {completedOrder.phone}.
                </p>
              </div>
            </div>

            <div className="bg-white rounded border border-[#ececec] p-4 text-[13.5px] space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-500">Hình thức nhận hàng:</span>
                <span className="font-semibold">
                  {completedOrder.deliveryMethod === 'pickup'
                    ? 'Nhận tại cửa hàng'
                    : 'Giao hàng tận nơi'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Địa chỉ:</span>
                <span className="font-semibold text-right max-w-[360px]">
                  {completedOrder.address} ({completedOrder.city})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Thanh toán:</span>
                <span className="font-semibold">
                  {completedOrder.paymentMethod === 'cod'
                    ? 'Thanh toán khi nhận hàng (COD)'
                    : 'Chuyển khoản ngân hàng'}
                </span>
              </div>
              <div className="flex justify-between text-[16px] font-bold pt-2 border-t border-gray-100">
                <span>Tổng thanh toán:</span>
                <span className="text-[#be1035]">{formatVND(completedOrder.total)}</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/ruou-manh-cao-cap"
                className="inline-block px-6 py-2.5 bg-[#be1035] hover:bg-[#990d23] text-white font-bold uppercase text-[13px] rounded-[4px]"
              >
                Tiếp tục mua sắm
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="w-full bg-white py-14 text-center">
        <div className="wcl-container">
          <p className="text-[15px] text-gray-600 mb-4">Giỏ hàng của bạn đang trống.</p>
          <Link
            to="/ruou-manh-cao-cap"
            className="inline-block px-6 py-2.5 bg-[#be1035] text-white font-bold uppercase text-[13px] rounded-[4px]"
          >
            Quay trở lại cửa hàng
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full bg-white py-8">
      <div className="wcl-container">
        <h1 className="text-[26px] font-bold text-[#0a0a0a] mb-6">Thanh toán đơn hàng</h1>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="m-0 text-[17px] font-bold uppercase text-[#0a0a0a] border-b border-gray-200 pb-2">
              Thông tin khách hàng
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold mb-1">
                  Họ và Tên <span className="text-[#be1035]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#be1035]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold mb-1">
                  Số điện thoại <span className="text-[#be1035]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="094 669 8008"
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#be1035]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold mb-1">Email (tùy chọn)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#be1035]"
                />
              </div>
              <div>
                <label className="block text-[13px] font-semibold mb-1">Tỉnh / Thành phố</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px] bg-white focus:outline-none focus:border-[#be1035]"
                >
                  <option value="Hà Nội">Hà Nội</option>
                  <option value="TP. Hồ Chí Minh">TP. Hồ Chí Minh</option>
                  <option value="Đà Nẵng">Đà Nẵng</option>
                  <option value="Nha Trang">Nha Trang</option>
                  <option value="Hội An">Hội An</option>
                  <option value="Phú Quốc">Phú Quốc</option>
                  <option value="Tỉnh thành khác">Tỉnh thành khác</option>
                </select>
              </div>
            </div>

            {/* Delivery vs Showroom Pickup */}
            <div className="space-y-2.5 pt-2">
              <label className="block text-[13px] font-semibold">Phương thức nhận hàng</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`p-3 rounded border text-left flex items-center gap-2.5 cursor-pointer ${
                    deliveryMethod === 'delivery'
                      ? 'border-[#be1035] bg-[#fbf8f2]'
                      : 'border-gray-300'
                  }`}
                >
                  <Truck className="w-4 h-4 text-[#be1035]" />
                  <span className="text-[13.5px] font-semibold">Giao hàng tận nơi</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`p-3 rounded border text-left flex items-center gap-2.5 cursor-pointer ${
                    deliveryMethod === 'pickup'
                      ? 'border-[#be1035] bg-[#fbf8f2]'
                      : 'border-gray-300'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-[#be1035]" />
                  <span className="text-[13.5px] font-semibold">Nhận tại cửa hàng</span>
                </button>
              </div>
            </div>

            {deliveryMethod === 'delivery' ? (
              <div>
                <label className="block text-[13px] font-semibold mb-1">
                  Địa chỉ giao hàng <span className="text-[#be1035]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã..."
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#be1035]"
                />
              </div>
            ) : (
              <div>
                <label className="block text-[13px] font-semibold mb-1">
                  Chọn showroom WINECELLAR.VN
                </label>
                <select
                  value={pickupStore}
                  onChange={(e) => setPickupStore(e.target.value)}
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[13.5px] bg-white"
                >
                  {SHOWROOMS.flatMap((g) =>
                    g.stores.map((s) => (
                      <option key={s.tel} value={`${g.city}: ${s.address}`}>
                        {g.city} — {s.address} ({s.phone})
                      </option>
                    ))
                  )}
                </select>
              </div>
            )}

            <div>
              <label className="block text-[13px] font-semibold mb-1">Ghi chú đơn hàng</label>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ghi chú giao hàng, yêu cầu xuất hóa đơn VAT, gói quà tặng..."
                className="w-full p-3 border border-gray-300 rounded text-[14px] focus:outline-none focus:border-[#be1035]"
              />
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="border-2 border-[#be1035] rounded p-6 space-y-4">
              <h2 className="m-0 text-[16px] font-bold uppercase text-[#0a0a0a]">
                Đơn hàng của bạn
              </h2>

              <div className="divide-y divide-gray-200 max-h-[280px] overflow-y-auto text-[13.5px]">
                {cart.map(({ product, quantity }) => (
                  <div key={product.id} className="py-2.5 flex justify-between gap-3">
                    <span>
                      {product.name} <strong className="text-[#be1035]">× {quantity}</strong>
                    </span>
                    <span className="font-semibold whitespace-nowrap">
                      {formatVND(product.price * quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-200 pt-3 space-y-2 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tạm tính</span>
                  <span className="font-semibold">{formatVND(cartSubtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Ưu đãi ({couponCode})</span>
                    <span>-{formatVND(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Phí vận chuyển</span>
                  <span>{shippingFee === 0 ? 'Miễn phí' : formatVND(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-[18px] font-bold pt-2 border-t border-gray-200">
                  <span>Tổng cộng</span>
                  <span className="text-[#be1035]">{formatVND(cartTotal)}</span>
                </div>
              </div>

              {/* Payment Method */}
              <div className="space-y-2 pt-2 border-t border-gray-200 text-[13.5px]">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="accent-[#be1035]"
                  />
                  <span className="font-semibold">Thanh toán khi nhận hàng (COD)</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === 'bank'}
                    onChange={() => setPaymentMethod('bank')}
                    className="accent-[#be1035]"
                  />
                  <span className="font-semibold">Chuyển khoản ngân hàng</span>
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#be1035] hover:bg-[#990d23] text-white font-bold uppercase text-[14px] rounded-[4px] cursor-pointer transition-colors"
              >
                ĐẶT HÀNG NGAY
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
};
