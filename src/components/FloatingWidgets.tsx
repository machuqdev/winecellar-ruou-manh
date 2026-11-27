import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, Gift, Home, MapPin, MessageCircle, Percent, Phone } from 'lucide-react';
import { ASSETS } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export const FloatingWidgets: React.FC = () => {
  const { setUuDaiOpen, setStoreLocatorOpen, lang } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop Right Floating Dock (4 buttons matching step_1.png) */}
      <div className="hidden md:flex flex-col fixed right-0 top-1/2 -translate-y-1/2 z-40 rounded-l-lg overflow-hidden shadow-lg bg-[#be1035] text-white text-[11px] font-medium divide-y divide-white/20">
        <Link
          to="/ruou-manh-cao-cap"
          className="flex flex-col items-center justify-center w-[64px] py-2.5 hover:bg-[#990d23] transition-colors text-white"
        >
          <Home className="w-5 h-5 mb-1" />
          <span>{lang === 'vi' ? 'Trang chủ' : 'Home'}</span>
        </Link>
        <a
          href="tel:0946698008"
          className="flex flex-col items-center justify-center w-[64px] py-2.5 hover:bg-[#990d23] transition-colors text-white"
        >
          <Phone className="w-5 h-5 mb-1" />
          <span>Hotline</span>
        </a>
        <a
          href="https://zalo.me/306009538036482403"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center w-[64px] py-2.5 hover:bg-[#990d23] transition-colors text-white"
        >
          <span className="w-5 h-5 mb-1 rounded-full border border-white flex items-center justify-center text-[9px] font-bold">
            Zalo
          </span>
          <span>Zalo</span>
        </a>
        <a
          href="https://m.me/winecellar.vn"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center w-[64px] py-2.5 hover:bg-[#990d23] transition-colors text-white"
        >
          <MessageCircle className="w-5 h-5 mb-1" />
          <span>Messenger</span>
        </a>
      </div>

      {/* Go to Top Button (crimson circle matching reference screenshot) */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Go to top"
          className="fixed right-4 bottom-[62px] z-40 w-9 h-9 rounded-full bg-[#be1035] hover:bg-[#990d23] text-white shadow-lg flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Desktop Sticky Bottom Bar (3 actions matching step_1.png) */}
      <div className="hidden md:block fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-[#e5e5e5] shadow-[0_-2px_10px_rgba(0,0,0,0.06)]">
        <div className="wcl-container grid grid-cols-3 divide-x divide-[#e5e5e5] h-[50px]">
          <button
            type="button"
            onClick={() => setStoreLocatorOpen(true)}
            className="flex items-center justify-center gap-2.5 text-[13px] font-semibold uppercase text-[#2d2b2b] hover:text-[#be1035] transition-colors cursor-pointer"
          >
            <img src={ASSETS.icons.map} alt="" className="w-5 h-5" />
            <span>{lang === 'vi' ? 'Tìm cửa hàng' : 'Find a Store'}</span>
          </button>

          <button
            type="button"
            onClick={() => setUuDaiOpen(true)}
            className="flex items-center justify-center gap-2.5 text-[13px] font-semibold uppercase text-[#2d2b2b] hover:text-[#be1035] transition-colors cursor-pointer"
          >
            <img src={ASSETS.icons.gift} alt="" className="w-5 h-5" />
            <span>{lang === 'vi' ? 'Nhận ưu đãi' : 'Get Offers'}</span>
          </button>

          <Link
            to="/qua-tang-doanh-nghiep"
            className="flex items-center justify-center gap-2.5 text-[13px] font-semibold uppercase text-[#2d2b2b] hover:text-[#be1035] transition-colors"
          >
            <Gift className="w-5 h-5 text-[#be1035]" />
            <span>{lang === 'vi' ? 'Quà Tặng Doanh Nghiệp' : 'Corporate Gifts'}</span>
          </Link>
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar (4 red actions matching full_r0_s1_mobile-load.png) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#be1035] text-white grid grid-cols-4 h-[56px] shadow-[0_-2px_10px_rgba(0,0,0,0.15)]">
        <a
          href="tel:0946698008"
          className="flex flex-col items-center justify-center text-[11px] font-medium text-white"
        >
          <Phone className="w-5 h-5 mb-0.5" />
          <span>Gọi điện</span>
        </a>
        <a
          href="https://zalo.me/306009538036482403"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center text-[11px] font-medium text-white"
        >
          <MapPin className="w-5 h-5 mb-0.5 hidden" />
          <span className="w-5 h-5 mb-0.5 rounded border border-white flex items-center justify-center text-[9px] font-bold">
            Zalo
          </span>
          <span>Chat Zalo</span>
        </a>
        <a
          href="https://m.me/winecellar.vn"
          target="_blank"
          rel="noreferrer"
          className="flex flex-col items-center justify-center text-[11px] font-medium text-white"
        >
          <MessageCircle className="w-5 h-5 mb-0.5" />
          <span>Messenger</span>
        </a>
        <button
          type="button"
          onClick={() => setUuDaiOpen(true)}
          className="flex flex-col items-center justify-center text-[11px] font-medium text-white cursor-pointer"
        >
          <Percent className="w-5 h-5 mb-0.5" />
          <span>Khuyến mãi</span>
        </button>
      </div>
    </>
  );
};
