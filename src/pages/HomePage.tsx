import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import {
  HOME_PROMO_CARDS,
  HOME_SLIDES,
  KNOWLEDGE_ARTICLES,
  PRODUCER_LOGOS,
} from '../data/siteContent';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

export const HomePage: React.FC = () => {
  const { lang } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HOME_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const featuredSpirits = PRODUCTS.filter((p) => p.inStock).slice(0, 6);

  return (
    <main className="w-full bg-white">
      {/* 1. Full-Width Hero Carousel (matches page_wait-home.png) */}
      <section className="relative w-full overflow-hidden bg-[#990d23]">
        <div className="relative w-full h-[220px] sm:h-[360px] md:h-[480px]">
          {HOME_SLIDES.map((slide, i) => (
            <Link
              key={slide.id}
              to={slide.to}
              className={`absolute inset-0 transition-opacity duration-700 ${
                i === slideIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                className="w-full h-full object-cover object-center"
              />
            </Link>
          ))}

          {/* Left / Right Arrows */}
          <button
            type="button"
            onClick={() =>
              setSlideIdx((prev) => (prev - 1 + HOME_SLIDES.length) % HOME_SLIDES.length)
            }
            aria-label="Slide trước"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/60 bg-black/25 hover:bg-black/50 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => setSlideIdx((prev) => (prev + 1) % HOME_SLIDES.length)}
            aria-label="Slide tiếp theo"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/60 bg-black/25 hover:bg-black/50 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dot Indicators */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {HOME_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSlideIdx(i)}
                aria-label={`Slide ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full border border-white transition-all cursor-pointer ${
                  i === slideIdx ? 'bg-white scale-110' : 'bg-transparent opacity-70'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 2. Two-Column Promo Cards (matches page_wait-home.png) */}
      <section className="wcl-container py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HOME_PROMO_CARDS.map((card) => (
            <Link
              key={card.title}
              to={card.to}
              className="block rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <img src={card.image} alt={card.title} className="w-full h-auto object-cover" />
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Spirits Section */}
      <section className="wcl-container py-6">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#ececec]">
          <h2 className="m-0 text-[20px] md:text-[22px] font-bold uppercase text-[#990d23]">
            {lang === 'vi' ? 'Rượu Mạnh Tuyển Chọn' : 'Curated Premium Spirits'}
          </h2>
          <Link
            to="/ruou-manh-cao-cap"
            className="text-[13px] font-bold uppercase text-[#be1035] hover:underline"
          >
            {lang === 'vi' ? 'Xem tất cả 92 sản phẩm →' : 'View all 92 spirits →'}
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 border-l border-t border-[#ececec]">
          {featuredSpirits.map((p) => (
            <ProductCard key={p.id} product={p} mode="grid" />
          ))}
        </div>
      </section>

      {/* 4. Featured Producers Brand Strip */}
      <section className="wcl-container py-8 border-t border-[#ececec]">
        <div className="text-center mb-5">
          <h2 className="m-0 text-[18px] font-bold uppercase text-[#990d23]">
            {lang === 'vi' ? 'THƯƠNG HIỆU NỔI BẬT' : 'FEATURED PRODUCERS'}
          </h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4 items-center">
          {PRODUCER_LOGOS.map((brand) => (
            <Link
              key={brand.name}
              to="/nha-san-xuat"
              className="p-3 flex items-center justify-center grayscale hover:grayscale-0 opacity-85 hover:opacity-100 transition-all"
            >
              <img
                src={brand.image}
                alt={brand.name}
                className="max-h-[54px] w-auto object-contain"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* 5. Knowledge Highlights */}
      <section className="wcl-container py-8 border-t border-[#ececec]">
        <div className="flex items-center justify-between mb-5">
          <h2 className="m-0 text-[19px] font-bold uppercase text-[#0a0a0a]">
            {lang === 'vi' ? 'Kiến Thức & Nghệ Thuật Thưởng Thức' : 'Wine & Spirits Knowledge'}
          </h2>
          <Link to="/kien-thuc" className="text-[13px] font-bold text-[#be1035] hover:underline">
            {lang === 'vi' ? 'Xem thêm →' : 'Read more →'}
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {KNOWLEDGE_ARTICLES.slice(0, 3).map((art) => (
            <Link
              key={art.id}
              to="/kien-thuc"
              className="group border border-[#ececec] rounded overflow-hidden hover:shadow-md transition-shadow"
            >
              <img
                src={art.image}
                alt={art.title}
                className="w-full h-[180px] object-cover group-hover:scale-[1.03] transition-transform duration-300"
              />
              <div className="p-4">
                <h3 className="m-0 text-[15px] font-bold text-[#0a0a0a] group-hover:text-[#be1035] line-clamp-2 mb-2">
                  {art.title}
                </h3>
                <p className="m-0 text-[13px] text-[#4a4a4a] line-clamp-2">{art.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};
