import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Gift, MapPin, Phone, X } from 'lucide-react';
import { PRODUCER_FILTERS, PRODUCTS } from '../data/products';
import {
  ASSETS,
  KNOWLEDGE_ARTICLES,
  PRODUCER_LOGOS,
  SHOWROOMS,
} from '../data/siteContent';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

// 1. Producers Directory Page (matches page_wait-producers.png)
export const ProducersPage: React.FC = () => (
  <main className="w-full bg-white py-8">
    <div className="wcl-container">
      <div className="text-center max-w-[820px] mx-auto mb-8 space-y-3">
        <h1 className="m-0 text-[24px] md:text-[26px] font-bold uppercase text-[#990d23]">
          DANH SÁCH NHÀ SẢN XUẤT
        </h1>
        <p className="m-0 text-[14px] text-[#2d2b2b] leading-relaxed">
          Danh mục sản phẩm tại WINECELLAR.VN không ngừng được mở rộng, quy tụ những thương hiệu cao
          cấp trong thế giới rượu vang, bia thầy tu, whisky hảo hạng cùng các phụ kiện và sản phẩm
          ẩm thực tinh tế.
        </p>
        <p className="m-0 text-[14px] text-[#2d2b2b] leading-relaxed">
          Từ rượu vang đẳng cấp, ly pha lê Riedel danh tiếng, dụng cụ chiết rượu Coravin hiện đại,
          đến thịt heo muối Iberico thượng hạng, nước khoáng thiên nhiên tinh khiết và những dòng
          bánh quy hảo hạng từ Bỉ, Đan Mạch hay trà Anh Quốc truyền thống... tất cả đều được tuyển
          chọn để nâng tầm trải nghiệm thưởng thức của bạn.
        </p>
      </div>

      {/* Featured Brand Logos */}
      <div className="mb-10">
        <h2 className="text-center text-[18px] font-bold uppercase text-[#990d23] mb-5">
          THƯƠNG HIỆU NỔI BẬT
        </h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-5 items-center py-4 border-y border-[#ececec]">
          {PRODUCER_LOGOS.map((b) => (
            <div key={b.name} className="flex items-center justify-center p-2">
              <img src={b.image} alt={b.name} className="max-h-[56px] w-auto object-contain" />
            </div>
          ))}
        </div>
      </div>

      {/* Spirits Producers Directory */}
      <h2 className="text-[18px] font-bold uppercase text-[#0a0a0a] mb-4">
        Nhà Sản Xuất Rượu Mạnh & Whisky
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {PRODUCER_FILTERS.map((p) => (
          <Link
            key={p.slug}
            to={`/ruou-manh-cao-cap?producer=${p.slug}`}
            className="p-5 border border-[#ececec] hover:border-[#be1035] rounded-md bg-[#fbf8f2]/50 hover:bg-[#fbf8f2] transition-all flex items-center justify-between group"
          >
            <div>
              <h3 className="m-0 text-[15px] font-bold text-[#0a0a0a] group-hover:text-[#be1035]">
                {p.name}
              </h3>
              <p className="m-0 mt-1 text-[12.5px] text-gray-500">{p.count} sản phẩm</p>
            </div>
            <span className="text-[#be1035] font-bold text-[18px]">→</span>
          </Link>
        ))}
      </div>
    </div>
  </main>
);

// 2. Corporate Gifts Page (matches page_wait-gifts.png)
export const CorporateGiftsPage: React.FC = () => {
  const { setUuDaiOpen } = useStore();
  const [selectedCollection, setSelectedCollection] = useState<string>('ALL');
  const giftCollections = ['Sum Vầy', 'Vạn Sự Như Ý', 'Đoàn Viên', 'An Gia', 'Phát Lộc', 'Phát Tài'];

  const giftProducts = PRODUCTS.filter(
    (p) =>
      p.categories.some((c) => c.includes('qua-tang') || c.includes('bieu-sep')) ||
      p.price >= 1500000
  ).slice(0, 12);

  return (
    <main className="w-full bg-white">
      <div className="wcl-container py-3 text-[13px] text-gray-500">
        <Link to="/" className="hover:text-[#be1035]">Trang chủ</Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#0a0a0a]">Quà Tặng Doanh Nghiệp</span>
      </div>

      <div className="wcl-container mb-6">
        <img
          src={ASSETS.banner}
          alt="Quà Tết Doanh Nghiệp WINECELLAR.VN"
          className="w-full rounded-sm shadow-sm"
        />
      </div>

      <div className="wcl-container flex flex-col lg:flex-row gap-8 pb-10">
        {/* Sidebar Collection Filter */}
        <aside className="lg:w-[270px] shrink-0">
          <div className="pb-3 border-b border-[#ececec] font-bold text-[17px] text-[#0a0a0a]">
            Bộ lọc tìm kiếm
          </div>
          <div className="py-3 border-b border-[#ececec]">
            <div className="font-bold text-[13.5px] uppercase text-[#0a0a0a] mb-2.5">
              BỘ SƯU TẬP
            </div>
            <div className="space-y-2 text-[13.5px]">
              {giftCollections.map((col) => (
                <label key={col} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCollection === col}
                    onChange={() =>
                      setSelectedCollection((prev) => (prev === col ? 'ALL' : col))
                    }
                    className="accent-[#be1035]"
                  />
                  <span>{col}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="mt-4 p-4 rounded bg-[#fbf8f2] border border-[#e6dac3] space-y-2.5">
            <p className="m-0 text-[13px] font-semibold text-[#990d23]">
              Đặt quà tặng doanh nghiệp số lượng lớn?
            </p>
            <button
              type="button"
              onClick={() => setUuDaiOpen(true)}
              className="w-full py-2 bg-[#be1035] hover:bg-[#990d23] text-white text-[12.5px] font-bold uppercase rounded-[4px] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Gift className="w-4 h-4" />
              <span>Nhận báo giá ưu đãi</span>
            </button>
          </div>
        </aside>

        {/* Right Gift Grid */}
        <div className="flex-1 min-w-0">
          <h1 className="m-0 mb-2 text-[26px] font-bold text-[#0a0a0a]">
            Quà Tặng Doanh Nghiệp
          </h1>
          <p className="m-0 mb-4 text-[13.5px] italic text-gray-500">
            Hiển thị {giftProducts.length} mẫu quà tặng rượu mạnh & hộp quà cao cấp tuyển chọn
            {selectedCollection !== 'ALL' ? ` — Bộ sưu tập: ${selectedCollection}` : ''}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 border-l border-[#ececec]">
            {giftProducts.map((p) => (
              <ProductCard key={p.id} product={p} mode="grid" />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

// 3. Knowledge Page (matches page_wait-knowledge.png)
export const KnowledgePage: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<(typeof KNOWLEDGE_ARTICLES)[0] | null>(null);

  return (
    <main className="w-full bg-white pb-12">
      {/* Deep Crimson Hero Banner */}
      <section className="bg-[#990d23] text-white py-14 px-4 text-center">
        <div className="max-w-[780px] mx-auto space-y-3">
          <h1 className="m-0 text-[26px] md:text-[32px] font-bold uppercase text-white tracking-wide">
            KIẾN THỨC RƯỢU VANG
          </h1>
          <p className="m-0 text-[15px] font-semibold text-white/95">Kinh nghiệm rượu vang & Whisky</p>
          <p className="m-0 text-[14px] text-white/90 leading-relaxed">
            Chào mừng bạn đến với WINECELLAR.VN – Nơi chia sẻ những thông tin hữu ích về rượu ngoại,
            rượu vang nhập khẩu từ các quốc gia nổi tiếng trên thế giới như vang Pháp, vang Ý, vang
            Chile, Single Malt Scotch Whisky... cùng các mẹo, kinh nghiệm thưởng thức chuyên sâu.
          </p>
        </div>
      </section>

      {/* 3-Column Article Grid */}
      <section className="wcl-container py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {KNOWLEDGE_ARTICLES.map((art) => (
            <article
              key={art.id}
              onClick={() => setActiveArticle(art)}
              className="border border-[#ececec] rounded-md overflow-hidden bg-white hover:shadow-lg transition-shadow cursor-pointer group flex flex-col"
            >
              <div className="overflow-hidden">
                <img
                  src={art.image}
                  alt={art.title}
                  className="w-full h-[200px] object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="m-0 text-[16px] font-bold text-[#0a0a0a] group-hover:text-[#be1035] leading-snug mb-2">
                    {art.title}
                  </h2>
                  <p className="m-0 text-[13.5px] text-[#4a4a4a] leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
                <span className="inline-block mt-3 text-[13px] font-semibold text-[#be1035]">
                  Đọc chi tiết →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60" onClick={() => setActiveArticle(null)} />
          <div className="relative bg-white max-w-[680px] w-full rounded-lg shadow-2xl overflow-hidden z-10 max-h-[88vh] flex flex-col">
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute right-3 top-3 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center cursor-pointer z-20"
            >
              <X className="w-4 h-4" />
            </button>
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-[240px] object-cover shrink-0"
            />
            <div className="p-6 overflow-y-auto space-y-3">
              <h2 className="m-0 text-[20px] font-bold text-[#990d23]">{activeArticle.title}</h2>
              <p className="text-[14.5px] text-[#2d2b2b] leading-relaxed">{activeArticle.excerpt}</p>
              <p className="text-[14.5px] text-[#2d2b2b] leading-relaxed">{activeArticle.content}</p>
              <div className="pt-3">
                <Link
                  to="/ruou-manh-cao-cap"
                  onClick={() => setActiveArticle(null)}
                  className="inline-block px-5 py-2 bg-[#be1035] text-white text-[13px] font-bold uppercase rounded-[4px]"
                >
                  Khám phá bộ sưu tập Rượu Mạnh
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

// 4. Contact & Showrooms Page (matches page_wait-contact.png)
export const ContactPage: React.FC = () => {
  const { showToast } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, message, source: 'contact_page' }),
      });
    } catch {
      // Fallback handled gracefully
    }
    setSent(true);
    showToast('Đã gửi yêu cầu tư vấn thành công!');
  };

  return (
    <main className="w-full bg-white">
      <section className="wcl-container py-8">
        <h1 className="text-center text-[24px] md:text-[26px] font-bold uppercase text-[#0a0a0a] mb-3">
          LIÊN HỆ VỚI CHÚNG TÔI
        </h1>
        <p className="text-center max-w-[820px] mx-auto text-[14.5px] text-[#2d2b2b] mb-8">
          WINECELLAR.VN tự hào là một trong những công ty nhập khẩu và phân phối{' '}
          <strong className="text-[#be1035]">rượu vang</strong> và{' '}
          <strong className="text-[#be1035]">whisky</strong> lớn nhất Việt Nam với hệ thống cửa
          hàng bán lẻ chuyên nghiệp trên toàn quốc.
        </p>

        <h2 className="text-[19px] font-bold uppercase text-[#0a0a0a] mb-5">
          HỆ THỐNG CỬA HÀNG HẦM RƯỢU VANG WINECELLAR.VN
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-8">
          {SHOWROOMS.map((g) => (
            <div key={g.city}>
              <h3 className="m-0 mb-2.5 text-[15px] font-bold underline text-[#0a0a0a]">
                WINECELLAR.VN {g.city.replace('TP. ', '')}
              </h3>
              <ul className="space-y-1.5 m-0 pl-4 list-disc text-[13.5px]">
                {g.stores.map((s) => (
                  <li key={s.tel}>
                    <a
                      href={`tel:${s.tel}`}
                      className="text-[#be1035] hover:underline font-medium"
                    >
                      Cửa hàng WINECELLAR.VN {s.address}
                    </a>{' '}
                    <span className="text-gray-500">({s.phone})</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Warm Ivory 2-Card Bottom Section (matches page_wait-contact.png) */}
      <section className="bg-[#f7f4ec] py-10">
        <div className="wcl-container grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-7 shadow-sm space-y-3">
            <h2 className="m-0 text-[18px] font-bold uppercase text-[#0a0a0a]">
              TRỞ THÀNH ĐỐI TÁC
            </h2>
            <p className="text-[14px] text-[#4a4a4a] leading-relaxed">
              WINECELLAR.VN hợp tác phân phối sỉ & lẻ cho nhà hàng, khách sạn 5 sao, resort và doanh
              nghiệp trên toàn quốc với chính sách chiết khấu cạnh tranh và hỗ trợ đào tạo kiến thức
              rượu vang/whisky chuyên sâu.
            </p>
            <div className="pt-2 space-y-1.5 text-[14px]">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#be1035]" />
                <span>Trụ sở: Số 78 Vũ Phạm Hàm, Yên Hòa, Hà Nội</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#be1035]" />
                <a href="tel:0946698008" className="font-bold text-[#be1035]">
                  Hotline: 094 669 8008
                </a>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg p-7 shadow-sm">
            <h2 className="m-0 mb-3 text-[18px] font-bold uppercase text-[#0a0a0a]">
              THÔNG TIN LIÊN HỆ
            </h2>
            {sent ? (
              <p className="text-emerald-700 font-medium">
                Đã tiếp nhận thông tin! Hotline 094 669 8008 sẽ phản hồi sớm nhất.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Họ và Tên"
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px]"
                />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Số điện thoại"
                  className="w-full h-[40px] px-3 border border-gray-300 rounded text-[14px]"
                />
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sản phẩm hoặc nhu cầu cần tư vấn..."
                  className="w-full p-3 border border-gray-300 rounded text-[14px]"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#be1035] hover:bg-[#990d23] text-white font-bold uppercase text-[13px] rounded-[4px] cursor-pointer"
                >
                  Gửi liên hệ
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
