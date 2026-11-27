import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../data/products';
import { ASSETS, formatVND } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  mode: 'grid' | 'list';
  onFilterProducer?: (producerSlug: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  mode,
  onFilterProducer,
}) => {
  const { addToCart, lang } = useStore();

  if (mode === 'list') {
    return (
      <div className="flex flex-col sm:flex-row gap-5 py-5 border-b border-[#ececec] bg-white relative group">
        {!product.inStock && (
          <span className="absolute top-4 left-2 z-10 bg-[#990d23] text-white text-[11px] font-semibold px-2.5 py-1 rounded-[4px]">
            {lang === 'vi' ? 'Hết hàng' : 'Out of stock'}
          </span>
        )}
        <Link
          to={`/san-pham/${product.slug}`}
          className="w-full sm:w-[200px] md:w-[230px] shrink-0 flex items-center justify-center p-2"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-[220px] w-auto object-contain group-hover:scale-[1.03] transition-transform duration-300"
          />
        </Link>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <Link
              to={`/san-pham/${product.slug}`}
              className="text-[17px] font-bold text-[#be1035] hover:text-[#990d23] leading-snug block mb-2"
            >
              {product.name}
            </Link>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] text-[#2d2b2b] mb-3">
              {product.producer && (
                <button
                  type="button"
                  onClick={() => onFilterProducer?.(product.producerSlug)}
                  className="flex items-center gap-1.5 text-[#be1035] hover:underline cursor-pointer"
                >
                  <img src={ASSETS.icons.producer} alt="" className="w-4 h-4" />
                  <span>{product.producer}</span>
                </button>
              )}
              {product.country && (
                <span className="flex items-center gap-1.5">
                  <img src={ASSETS.icons.country} alt="" className="w-4 h-4" />
                  <span>{product.country}</span>
                </span>
              )}
              {product.abv && (
                <span className="flex items-center gap-1.5">
                  <img src={ASSETS.icons.abv} alt="" className="w-4 h-4" />
                  <span>{product.abv}</span>
                </span>
              )}
              {product.volume && (
                <span className="flex items-center gap-1.5">
                  <img src={ASSETS.icons.volume} alt="" className="w-4 h-4" />
                  <span>{product.volume}</span>
                </span>
              )}
            </div>
            {product.description && (
              <p className="text-[13.5px] text-[#4a4a4a] leading-relaxed mb-3">
                {product.description}
              </p>
            )}
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <div className="flex items-baseline gap-2">
              {product.originalPrice && (
                <span className="text-[13px] text-gray-400 line-through">
                  {formatVND(product.originalPrice)}
                </span>
              )}
              <span className="text-[18px] font-bold text-[#be1035]">
                {formatVND(product.price)}
              </span>
            </div>
            <button
              type="button"
              onClick={() => addToCart(product)}
              disabled={!product.inStock}
              className={`px-4 py-2 text-[12px] font-semibold uppercase rounded-[4px] transition-colors cursor-pointer ${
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
                ? 'HẾT HÀNG'
                : 'OUT OF STOCK'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // GRID MODE (matches tall_desktop.png and full_r0_s1_mobile-load.png)
  return (
    <article className="flex flex-col justify-between p-3 md:p-4 border-b border-r border-[#ececec] bg-white relative group hover:shadow-[0_4px_18px_rgba(0,0,0,0.06)] transition-all duration-200">
      {!product.inStock && (
        <span className="absolute top-3 left-3 z-10 bg-[#990d23] text-white text-[11px] font-semibold px-2.5 py-1 rounded-[4px]">
          {lang === 'vi' ? 'Hết hàng' : 'Out of stock'}
        </span>
      )}

      {/* Top Head: Bottle Image + Attributes */}
      <div>
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2 md:gap-3 mb-3">
          <Link
            to={`/san-pham/${product.slug}`}
            className="w-full sm:w-[48%] flex items-center justify-center shrink-0"
          >
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-[180px] md:h-[210px] w-auto object-contain group-hover:scale-[1.03] transition-transform duration-300"
            />
          </Link>

          <div className="w-full sm:w-[52%] pt-1 space-y-2 text-[12.5px] text-[#2d2b2b]">
            {product.producer && (
              <div className="flex items-start gap-1.5">
                <img
                  src={ASSETS.icons.producer}
                  alt="Nhà sản xuất"
                  className="w-4 h-4 mt-0.5 shrink-0"
                />
                <button
                  type="button"
                  onClick={() => onFilterProducer?.(product.producerSlug)}
                  className="text-left text-[#be1035] hover:underline leading-tight cursor-pointer"
                >
                  {product.producer}
                </button>
              </div>
            )}
            {product.country && (
              <div className="flex items-start gap-1.5">
                <img
                  src={ASSETS.icons.country}
                  alt="Quốc gia"
                  className="w-4 h-4 mt-0.5 shrink-0"
                />
                <span className="leading-tight">{product.country}</span>
              </div>
            )}
            {product.abv && (
              <div className="flex items-start gap-1.5">
                <img
                  src={ASSETS.icons.abv}
                  alt="Nồng độ"
                  className="w-4 h-4 mt-0.5 shrink-0"
                />
                <span className="leading-tight">{product.abv}</span>
              </div>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="m-0 mb-2 text-[14px] md:text-[15px] font-bold leading-snug min-h-[40px]">
          <Link
            to={`/san-pham/${product.slug}`}
            className="text-[#be1035] hover:text-[#990d23] transition-colors line-clamp-2"
          >
            {product.name}
          </Link>
        </h3>

        {/* Description (hidden on very small mobile like original CSS, visible on sm+) */}
        {product.description && (
          <p className="hidden sm:line-clamp-4 text-[12.5px] italic text-[#4a4a4a] leading-[1.45] mb-3">
            {product.description}
          </p>
        )}
      </div>

      {/* Bottom Price + Add to Cart */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 mt-auto">
        <div className="flex flex-col">
          {product.originalPrice && (
            <span className="text-[11.5px] text-gray-400 line-through">
              {formatVND(product.originalPrice)}
            </span>
          )}
          <span className="text-[15px] md:text-[15.5px] font-bold text-[#be1035] whitespace-nowrap">
            {formatVND(product.price)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
          className={`px-3 py-2 text-[11px] font-semibold uppercase rounded-[4px] tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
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
            ? 'HẾT HÀNG'
            : 'OUT OF STOCK'}
        </button>
      </div>
    </article>
  );
};
