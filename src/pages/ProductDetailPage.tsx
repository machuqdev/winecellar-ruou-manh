import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronDown, Minus, Plus, Share2, Star, ZoomIn, X } from 'lucide-react';
import type { Product } from '../data/products';
import { ASSETS, formatVND } from '../data/siteContent';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, lang, showToast, products } = useStore();

  const product: Product | undefined = products.find((p) => p.slug === slug) || products[0];

  const [qty, setQty] = useState(1);
  const [userRating, setUserRating] = useState<number | null>(null);
  const [zoomOpen, setZoomOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setQty(1);
    setUserRating(null);
  }, [slug]);

  if (!product) return null;

  const related = products.filter(
    (p) => p.id !== product.id && (p.producerSlug === product.producerSlug || p.spiritType === product.spiritType)
  ).slice(0, 6);

  const displayedVotes = product.votes + (userRating ? 1 : 0);
  const displayedRating = userRating
    ? (((product.rating * product.votes) + userRating) / displayedVotes).toFixed(1)
    : product.rating;

  return (
    <main className="w-full bg-white py-4">
      {/* Breadcrumb */}
      <div className="wcl-container py-2 text-[13px] text-gray-500 mb-4">
        <Link to="/" className="hover:text-[#be1035]">
          {lang === 'vi' ? 'Trang chủ' : 'Home'}
        </Link>
        <span className="mx-2">/</span>
        <Link to="/ruou-manh-cao-cap" className="hover:text-[#be1035]">
          {lang === 'vi' ? 'Rượu Mạnh' : 'Spirits'}
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#0a0a0a]">{product.spiritType}</span>
      </div>

      {/* Main 3-Column Product Hero (matches rec2_step5_wait-product-detail.png) */}
      <div className="wcl-container grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#ececec]">
        {/* Left: Product Image (4 cols) */}
        <div className="lg:col-span-4 relative">
          {!product.inStock && (
            <span className="absolute top-3 left-3 z-10 bg-[#990d23] text-white text-[12px] font-semibold px-3 py-1 rounded-[4px]">
              {lang === 'vi' ? 'Hết hàng' : 'Out of stock'}
            </span>
          )}
          <div
            onClick={() => setZoomOpen(true)}
            className="border border-[#ececec] rounded-md p-6 flex items-center justify-center bg-white cursor-zoom-in relative group"
          >
            <img
              src={product.image}
              alt={product.name}
              className="max-h-[420px] w-auto object-contain group-hover:scale-[1.03] transition-transform"
            />
            <span className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center">
              <ZoomIn className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Center: Info & Add to Cart (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h1 className="m-0 text-[24px] md:text-[28px] font-bold text-[#990d23] leading-snug">
            {product.name}
          </h1>

          <p className="m-0 text-[13px] text-gray-500">SKU: {product.sku}</p>

          <p className="text-[14.5px] leading-relaxed text-[#2d2b2b]">
            {product.description ||
              `${product.name} là dòng ${product.spiritType} cao cấp đến từ nhà sản xuất ${product.producer} (${product.country || 'Scotland'}), mang đến trải nghiệm hương vị tinh tế và chiều sâu ấn tượng.`}
          </p>

          {/* Interactive Star Rating */}
          <div className="flex items-center gap-2 text-[13.5px]">
            <span className="text-gray-600">{lang === 'vi' ? 'Đánh giá:' : 'Rating:'}</span>
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => {
                    setUserRating(star);
                    showToast(`Cảm ơn bạn đã đánh giá ${star}/5 sao!`);
                  }}
                  className="cursor-pointer"
                >
                  <Star
                    className={`w-4 h-4 ${
                      star <= (userRating ?? Math.round(product.rating))
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-gray-600">
              {displayedRating}/5 - ({displayedVotes} votes)
            </span>
          </div>

          {/* 4-Attribute Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 py-3">
            {product.volume && (
              <div className="flex items-start gap-2.5">
                <img src={ASSETS.icons.volume} alt="" className="w-5 h-5 mt-0.5" />
                <div>
                  <div className="text-[11px] uppercase text-gray-400 font-semibold">DUNG TÍCH</div>
                  <div className="text-[13.5px] font-medium text-[#0a0a0a]">{product.volume}</div>
                </div>
              </div>
            )}
            {product.producer && (
              <div className="flex items-start gap-2.5">
                <img src={ASSETS.icons.producer} alt="" className="w-5 h-5 mt-0.5" />
                <div>
                  <div className="text-[11px] uppercase text-gray-400 font-semibold">
                    NHÀ SẢN XUẤT
                  </div>
                  <Link
                    to={`/ruou-manh-cao-cap?producer=${product.producerSlug}`}
                    className="text-[13.5px] font-medium text-[#be1035] hover:underline"
                  >
                    {product.producer}
                  </Link>
                </div>
              </div>
            )}
            {product.country && (
              <div className="flex items-start gap-2.5">
                <img src={ASSETS.icons.country} alt="" className="w-5 h-5 mt-0.5" />
                <div>
                  <div className="text-[11px] uppercase text-gray-400 font-semibold">QUỐC GIA</div>
                  <div className="text-[13.5px] font-medium text-[#0a0a0a]">{product.country}</div>
                </div>
              </div>
            )}
            {product.abv && (
              <div className="flex items-start gap-2.5">
                <img src={ASSETS.icons.abv} alt="" className="w-5 h-5 mt-0.5" />
                <div>
                  <div className="text-[11px] uppercase text-gray-400 font-semibold">NỒNG ĐỘ</div>
                  <div className="text-[13.5px] font-medium text-[#0a0a0a]">{product.abv}</div>
                </div>
              </div>
            )}
          </div>

          <hr className="border-t border-dashed border-gray-300" />

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-[28px] font-bold text-[#be1035]">{formatVND(product.price)}</span>
            {product.originalPrice && (
              <span className="text-[16px] text-gray-400 line-through">
                {formatVND(product.originalPrice)}
              </span>
            )}
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="inline-flex items-center border border-gray-300 rounded h-[42px]">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-9 h-full flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                className="w-12 h-full text-center text-[14px] font-semibold focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="w-9 h-full flex items-center justify-center hover:bg-gray-100 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => addToCart(product, qty)}
              disabled={!product.inStock}
              className={`h-[42px] px-7 font-bold uppercase text-[13.5px] rounded-[4px] transition-colors cursor-pointer ${
                product.inStock
                  ? 'bg-[#be1035] hover:bg-[#990d23] text-white'
                  : 'bg-gray-200 text-gray-500 cursor-not-allowed'
              }`}
            >
              {product.inStock
                ? lang === 'vi'
                  ? 'THÊM VÀO GIỎ HÀNG'
                  : 'ADD TO CART'
                : lang === 'vi'
                ? 'TẠM HẾT HÀNG'
                : 'OUT OF STOCK'}
            </button>
          </div>

          {/* Share */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                showToast('Đã sao chép liên kết sản phẩm!');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 text-[12.5px] text-gray-700 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Chia sẻ sản phẩm</span>
            </button>
          </div>
        </div>

        {/* Right: Policy Box (3 cols) */}
        <div className="lg:col-span-3">
          <div className="bg-[#f7f7f7] border border-[#ececec] rounded-md p-5 text-[13px] text-[#2d2b2b] space-y-2.5">
            <ul className="m-0 pl-4 space-y-2 list-disc">
              <li>Giá sản phẩm đã bao gồm VAT</li>
              <li>Phí giao hàng tùy theo từng khu vực.</li>
              <li>
                Miễn phí giao hàng nội thành Hà Nội, Đà Nẵng, Hội An, Nha Trang, TP. HCM, Phú Quốc
                cho đơn hàng từ <strong>1.000.000đ</strong>
              </li>
              <li>Cam kết 100% nhập khẩu nguyên chai chính hãng, bảo quản chuẩn hầm rượu.</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Product Tasting Notes & FAQ Accordion (.winecellar-key-info) */}
      <div className="wcl-container py-8 space-y-5 max-w-[960px]">
        <h2 className="text-[20px] font-bold text-[#0a0a0a]">Thông tin sản phẩm</h2>

        <details open className="winecellar-key-info">
          <summary className="flex items-center justify-between px-5 py-3.5 font-bold text-[15px] text-[#990d23] cursor-pointer list-none">
            <span>Ghi chú hương vị & Nghệ thuật chưng cất — {product.name}</span>
            <ChevronDown className="w-4 h-4" />
          </summary>
          <div className="px-5 pb-4 text-[14px] leading-relaxed space-y-2">
            <p className="m-0">
              {product.description ||
                `${product.name} mang sắc hổ phách óng ánh cùng tầng hương phức hợp đặc trưng từ nhà ${product.producer}.`}
            </p>
            <p className="m-0">
              <strong>Gợi ý thưởng thức:</strong> Thưởng thức nguyên chất (Neat) ở nhiệt độ 18–20°C
              trong ly Glencairn hoặc pha lê Riedel để cảm nhận trọn vẹn cấu trúc hương vị, hoặc thêm
              1–2 giọt nước tinh khiết để mở khóa các nốt hương ẩn sâu.
            </p>
          </div>
        </details>

        <details className="winecellar-key-info">
          <summary className="flex items-center justify-between px-5 py-3.5 font-bold text-[15px] text-[#990d23] cursor-pointer list-none">
            <span>Những câu hỏi thường gặp</span>
            <ChevronDown className="w-4 h-4" />
          </summary>
          <div className="px-5 pb-4 text-[14px] space-y-2">
            <p className="m-0">
              <strong>1. Sản phẩm có tem nhập khẩu và hóa đơn VAT không?</strong> — Toàn bộ sản phẩm
              tại WINECELLAR.VN đều là hàng nhập khẩu chính ngạch, đầy đủ chứng từ và đã bao gồm VAT.
            </p>
            <p className="m-0">
              <strong>2. Thời gian giao hàng mất bao lâu?</strong> — Giao nhanh trong 2h nội thành
              Hà Nội, TP.HCM, Đà Nẵng, Nha Trang, Hội An, Phú Quốc.
            </p>
          </div>
        </details>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="wcl-container py-6 border-t border-[#ececec]">
          <h3 className="text-[19px] font-bold uppercase text-[#0a0a0a] mb-4">
            {lang === 'vi' ? 'Sản phẩm tương tự' : 'Related Products'}
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 border-l border-t border-[#ececec]">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} mode="grid" />
            ))}
          </div>
        </section>
      )}

      {/* Lightbox Zoom Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            className="absolute top-5 right-5 text-white hover:text-gray-300 cursor-pointer"
          >
            <X className="w-7 h-7" />
          </button>
          <img
            src={product.image}
            alt={product.name}
            className="max-h-[85vh] max-w-[90vw] object-contain bg-white rounded p-6"
          />
        </div>
      )}
    </main>
  );
};
