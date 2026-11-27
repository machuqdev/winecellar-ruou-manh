import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight, LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { ASSETS, QUICK_PRICE_CHIPS, WHISKY_PRICE_TABLE, formatVND } from '../data/siteContent';
import { type FilterState, SidebarFilters } from '../components/SidebarFilters';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

type SortOption = 'price_asc' | 'price_desc' | 'popularity' | 'newest' | 'sale';

const ITEMS_PER_PAGE = 24;

export const CatalogPage: React.FC = () => {
  const { lang, products } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const [viewMode, setViewMode] = useState<'grid' | 'list'>(() =>
    searchParams.get('mode') === 'list' ? 'list' : 'grid'
  );
  const [sortBy, setSortBy] = useState<SortOption>('price_asc');
  const [page, setPage] = useState<number>(() => {
    const p = Number(searchParams.get('page') || '1');
    return Number.isFinite(p) && p > 0 ? p : 1;
  });

  const [filters, setFilters] = useState<FilterState>(() => ({
    minPrice: searchParams.get('min_price') ? Number(searchParams.get('min_price')) : null,
    maxPrice: searchParams.get('max_price') ? Number(searchParams.get('max_price')) : null,
    producer: searchParams.get('producer'),
    volume: searchParams.get('volume'),
    cask: searchParams.get('cask'),
    spiritType: searchParams.get('type'),
    category: searchParams.get('cat'),
    search: searchParams.get('search') || '',
  }));

  // Sync URL query params into filter state when navigating from header/footer links
  useEffect(() => {
    setFilters({
      minPrice: searchParams.get('min_price') ? Number(searchParams.get('min_price')) : null,
      maxPrice: searchParams.get('max_price') ? Number(searchParams.get('max_price')) : null,
      producer: searchParams.get('producer'),
      volume: searchParams.get('volume'),
      cask: searchParams.get('cask'),
      spiritType: searchParams.get('type'),
      category: searchParams.get('cat'),
      search: searchParams.get('search') || '',
    });
    if (searchParams.get('mode') === 'list') setViewMode('list');
    const p = Number(searchParams.get('page') || '1');
    setPage(Number.isFinite(p) && p > 0 ? p : 1);
  }, [searchParams]);

  const updateFilter = (next: Partial<FilterState>) => {
    const merged = { ...filters, ...next };
    setFilters(merged);
    setPage(1);

    const params = new URLSearchParams();
    if (merged.minPrice !== null) params.set('min_price', String(merged.minPrice));
    if (merged.maxPrice !== null) params.set('max_price', String(merged.maxPrice));
    if (merged.producer) params.set('producer', merged.producer);
    if (merged.volume) params.set('volume', merged.volume);
    if (merged.cask) params.set('cask', merged.cask);
    if (merged.spiritType) params.set('type', merged.spiritType);
    if (merged.category) params.set('cat', merged.category);
    if (merged.search.trim()) params.set('search', merged.search.trim());
    if (viewMode === 'list') params.set('mode', 'list');
    setSearchParams(params, { replace: true });
  };

  const resetFilters = () => {
    setFilters({
      minPrice: null,
      maxPrice: null,
      producer: null,
      volume: null,
      cask: null,
      spiritType: null,
      category: null,
      search: '',
    });
    setPage(1);
    setSearchParams(viewMode === 'list' ? { mode: 'list' } : {}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => {
      if (filters.minPrice !== null && p.price < filters.minPrice) return false;
      if (filters.maxPrice !== null && p.price > filters.maxPrice) return false;
      if (filters.producer && p.producerSlug !== filters.producer) return false;
      if (filters.volume && p.volume.toLowerCase() !== filters.volume.toLowerCase()) return false;
      if (filters.cask && p.caskNumber !== filters.cask) return false;
      if (filters.spiritType && p.spiritType !== filters.spiritType) return false;
      if (filters.category && !p.categories.includes(filters.category)) return false;
      if (filters.search.trim()) {
        const q = filters.search.trim().toLowerCase();
        const hay = `${p.name} ${p.producer} ${p.country} ${p.spiritType} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price_asc') return a.price - b.price || a.sortIndex - b.sortIndex;
      if (sortBy === 'price_desc') return b.price - a.price || a.sortIndex - b.sortIndex;
      if (sortBy === 'popularity') return b.votes - a.votes || a.sortIndex - b.sortIndex;
      if (sortBy === 'newest') return b.id - a.id;
      if (sortBy === 'sale') return (b.onSale ? 1 : 0) - (a.onSale ? 1 : 0) || a.price - b.price;
      return a.sortIndex - b.sortIndex;
    });
  }, [products, filters, sortBy]);

  const totalItems = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIdx = Math.min(startIdx + ITEMS_PER_PAGE, totalItems);
  const pageProducts = filteredProducts.slice(startIdx, endIdx);

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 320, behavior: 'smooth' });
  };

  const toggleViewMode = (mode: 'grid' | 'list') => {
    setViewMode(mode);
    const params = new URLSearchParams(searchParams);
    if (mode === 'list') params.set('mode', 'list');
    else params.delete('mode');
    setSearchParams(params, { replace: true });
  };

  return (
    <main className="w-full bg-white">
      {/* Breadcrumb */}
      <div className="wcl-container py-3 text-[13px] text-gray-500">
        <Link to="/" className="hover:text-[#be1035]">
          {lang === 'vi' ? 'Trang chủ' : 'Home'}
        </Link>
        <span className="mx-2">/</span>
        <span className="font-semibold text-[#0a0a0a]">
          {lang === 'vi' ? 'Rượu Mạnh' : 'Spirits'}
        </span>
      </div>

      {/* Category Banner ("AN GIA SUM VẦY") */}
      <div className="wcl-container mb-6">
        <Link to="/qua-tang-doanh-nghiep" className="block rounded-sm overflow-hidden shadow-sm">
          <img
            src={ASSETS.banner}
            alt="An Gia Sum Vầy - Quà Tặng Doanh Nghiệp WINECELLAR.VN"
            className="w-full h-auto object-cover"
          />
        </Link>
      </div>

      {/* 2-Column Main Archive */}
      <div className="wcl-container flex flex-col lg:flex-row gap-8">
        <SidebarFilters
          filters={filters}
          onChange={updateFilter}
          onReset={resetFilters}
          mobileOpen={mobileFilterOpen}
          onCloseMobile={() => setMobileFilterOpen(false)}
        />

        {/* Right Product Content */}
        <div className="flex-1 min-w-0">
          <h1 className="m-0 mb-2 text-[26px] md:text-[28px] font-bold text-[#0a0a0a]">
            {lang === 'vi' ? 'Rượu Mạnh' : 'Premium Spirits'}
          </h1>
          <p className="m-0 mb-4 text-[14px] text-[#4a4a4a]">
            {lang === 'vi'
              ? 'Bộ sưu tập Single Malt whisky, Rum, Gin, Cognac... đẳng cấp từ những thương hiệu hàng đầu trên thế giới.'
              : 'Collection of world-class Single Malt Whisky, Rum, Gin, Cognac and Vermouth from prestigious distilleries.'}
          </p>

          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-b border-[#ececec]">
            <div className="flex items-center gap-3">
              {/* Mobile Filter Trigger */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-1.5 text-[13px] font-bold uppercase text-[#0a0a0a] border border-gray-300 px-3 py-1.5 rounded cursor-pointer"
              >
                <SlidersHorizontal className="w-4 h-4" />
                <span>{lang === 'vi' ? 'Lọc sản phẩm' : 'Filters'}</span>
              </button>

              <p className="m-0 text-[13.5px] italic text-[#4a4a4a]">
                {totalItems === 0
                  ? lang === 'vi'
                    ? 'Không có sản phẩm phù hợp'
                    : 'No matching products'
                  : lang === 'vi'
                  ? `Hiển thị kết quả ${startIdx + 1}–${endIdx} trong số ${totalItems}`
                  : `Showing ${startIdx + 1}–${endIdx} of ${totalItems} results`}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Grid / List Toggle */}
              <div className="hidden sm:flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => toggleViewMode('grid')}
                  aria-label="Grid view"
                  className={`p-1.5 rounded border cursor-pointer transition-colors ${
                    viewMode === 'grid'
                      ? 'border-[#0a0a0a] text-[#0a0a0a] bg-gray-100'
                      : 'border-transparent text-gray-400 hover:text-[#0a0a0a]'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => toggleViewMode('list')}
                  aria-label="List view"
                  className={`p-1.5 rounded border cursor-pointer transition-colors ${
                    viewMode === 'list'
                      ? 'border-[#0a0a0a] text-[#0a0a0a] bg-gray-100'
                      : 'border-transparent text-gray-400 hover:text-[#0a0a0a]'
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Sort Select */}
              <select
                aria-label="Đơn hàng của cửa hàng"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-[36px] px-3 text-[13px] border border-[#ddd] rounded bg-white text-[#2d2b2b] focus:outline-none focus:border-[#be1035]"
              >
                <option value="popularity">
                  {lang === 'vi' ? 'Thứ tự theo mức độ phổ biến' : 'Sort by popularity'}
                </option>
                <option value="newest">{lang === 'vi' ? 'Mới nhất' : 'Latest'}</option>
                <option value="price_asc">
                  {lang === 'vi'
                    ? 'Thứ tự theo giá: thấp đến cao'
                    : 'Sort by price: low to high'}
                </option>
                <option value="price_desc">
                  {lang === 'vi'
                    ? 'Thứ tự theo giá: cao xuống thấp'
                    : 'Sort by price: high to low'}
                </option>
                <option value="sale">{lang === 'vi' ? 'Khuyến mại' : 'On sale'}</option>
              </select>
            </div>
          </div>

          {/* Quick Price Range Bar */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 py-2.5 border-b border-[#d5d5d5] text-[13px]">
            <span className="text-[#4a4a4a]">
              {lang === 'vi' ? 'Khoảng giá:' : 'Price range:'}
            </span>
            {QUICK_PRICE_CHIPS.map((chip) => {
              const active = filters.minPrice === chip.min && filters.maxPrice === chip.max;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() =>
                    active
                      ? updateFilter({ minPrice: null, maxPrice: null })
                      : updateFilter({ minPrice: chip.min, maxPrice: chip.max })
                  }
                  className={`cursor-pointer transition-colors ${
                    active
                      ? 'text-[#990d23] font-bold underline'
                      : 'text-[#be1035] hover:underline'
                  }`}
                >
                  {lang === 'vi' ? chip.label : chip.labelEn}
                </button>
              );
            })}
          </div>

          {/* Active Filter Tags */}
          {(filters.producer ||
            filters.volume ||
            filters.cask ||
            filters.spiritType ||
            filters.category ||
            filters.search ||
            filters.minPrice !== null ||
            filters.maxPrice !== null) && (
            <div className="flex flex-wrap items-center gap-2 py-3">
              {filters.search && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf8f2] border border-[#e6dac3] text-[12px] text-[#990d23]">
                  Từ khóa: <strong>{filters.search}</strong>
                  <button
                    type="button"
                    onClick={() => updateFilter({ search: '' })}
                    className="cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {filters.producer && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf8f2] border border-[#e6dac3] text-[12px] text-[#990d23]">
                  NSX: <strong>{filters.producer}</strong>
                  <button
                    type="button"
                    onClick={() => updateFilter({ producer: null })}
                    className="cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {filters.spiritType && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf8f2] border border-[#e6dac3] text-[12px] text-[#990d23]">
                  Loại: <strong>{filters.spiritType}</strong>
                  <button
                    type="button"
                    onClick={() => updateFilter({ spiritType: null })}
                    className="cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {filters.volume && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf8f2] border border-[#e6dac3] text-[12px] text-[#990d23]">
                  Dung tích: <strong>{filters.volume}</strong>
                  <button
                    type="button"
                    onClick={() => updateFilter({ volume: null })}
                    className="cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {filters.cask && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf8f2] border border-[#e6dac3] text-[12px] text-[#990d23]">
                  Cask: <strong>#{filters.cask}</strong>
                  <button
                    type="button"
                    onClick={() => updateFilter({ cask: null })}
                    className="cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              {(filters.minPrice !== null || filters.maxPrice !== null) && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#fbf8f2] border border-[#e6dac3] text-[12px] text-[#990d23]">
                  Giá:{' '}
                  <strong>
                    {formatVND(filters.minPrice ?? 0)} —{' '}
                    {filters.maxPrice !== null ? formatVND(filters.maxPrice) : '∞'}
                  </strong>
                  <button
                    type="button"
                    onClick={() => updateFilter({ minPrice: null, maxPrice: null })}
                    className="cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              <button
                type="button"
                onClick={resetFilters}
                className="text-[12px] font-semibold text-[#be1035] hover:underline ml-1 cursor-pointer"
              >
                {lang === 'vi' ? 'Xóa tất cả' : 'Reset all'}
              </button>
            </div>
          )}

          {/* Product Grid / List */}
          {pageProducts.length === 0 ? (
            <div className="py-16 text-center border border-[#ececec] rounded mt-4">
              <p className="text-[15px] text-gray-500 mb-4">
                {lang === 'vi'
                  ? 'Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại.'
                  : 'No products match the selected filters.'}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2 bg-[#be1035] text-white text-[13px] font-semibold uppercase rounded-[4px] cursor-pointer"
              >
                {lang === 'vi' ? 'Xem tất cả 92 sản phẩm' : 'View all 92 products'}
              </button>
            </div>
          ) : viewMode === 'grid' ? (
            <div className="grid grid-cols-2 md:grid-cols-3 border-l border-t border-[#ececec] mt-2">
              {pageProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  mode="grid"
                  onFilterProducer={(slug) => updateFilter({ producer: slug })}
                />
              ))}
            </div>
          ) : (
            <div className="divide-y divide-[#ececec]">
              {pageProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  mode="list"
                  onFilterProducer={(slug) => updateFilter({ producer: slug })}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Pagination"
              className="flex items-center justify-center gap-2 my-8"
            >
              {currentPage > 1 && (
                <button
                  type="button"
                  onClick={() => changePage(currentPage - 1)}
                  className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-[#0a0a0a] hover:border-[#be1035] hover:text-[#be1035] cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                <button
                  key={pNum}
                  type="button"
                  onClick={() => changePage(pNum)}
                  className={`w-9 h-9 rounded-full font-semibold text-[13.5px] flex items-center justify-center transition-colors cursor-pointer ${
                    pNum === currentPage
                      ? 'bg-[#be1035] text-white'
                      : 'border border-gray-300 text-[#0a0a0a] hover:border-[#be1035] hover:text-[#be1035]'
                  }`}
                >
                  {pNum}
                </button>
              ))}
              {currentPage < totalPages && (
                <button
                  type="button"
                  onClick={() => changePage(currentPage + 1)}
                  className="w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center text-[#0a0a0a] hover:border-[#be1035] hover:text-[#be1035] cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </nav>
          )}

          {/* SEO Editorial Section + Price Table (matches step_1_dom.html) */}
          <hr className="border-t border-[#e5e5e5] my-8" />
          <section className="space-y-4 text-[14.5px] leading-relaxed text-[#2d2b2b]">
            <h2 className="text-[22px] font-bold text-[#0a0a0a]">
              Tìm Hiểu Về Rượu Mạnh Cao Cấp
            </h2>
            <h3 className="text-[17px] font-bold text-[#0a0a0a]">
              1. Rượu Mạnh (Spirits) Là Gì?
            </h3>
            <p>
              <strong className="text-[#be1035]">Rượu mạnh</strong> (hay còn gọi là rượu spirits) là
              dòng rượu có nồng độ cồn cao nhất trong tất cả các loại thức uống có cồn. Rượu mạnh
              được tạo ra khi nấm men ăn đường và chuyển hóa thành ethanol, CO2 và một số chất khác.
              Vì thế phải tiến hành chưng cất để đạt được nồng độ cồn cao hơn — trung bình từ 40 độ
              (ABV) trở lên.
            </p>

            <h3 className="text-[17px] font-bold text-[#0a0a0a]">
              2. Có Những Loại Rượu Mạnh Nào?
            </h3>
            <p>
              Hiện nay trên thị trường có rất nhiều loại rượu mạnh, tuy nhiên 6 loại rượu mạnh cơ bản
              nhất gồm: rượu brandy (Cognac/Armagnac), rượu gin, rượu rum, rượu tequila, rượu vodka
              và rượu whisky. Mỗi loại được chưng cất theo phong cách riêng biệt, dùng trong các
              công thức cocktail sáng tạo hoặc thưởng thức nguyên chất (neat/on the rocks).
            </p>

            <h2 className="text-[22px] font-bold text-[#0a0a0a] pt-2">
              Tìm Hiểu Về Rượu Whisky
            </h2>
            <p>
              Whisky là một trong các loại{' '}
              <strong className="text-[#be1035]">rượu mạnh ngon</strong> được yêu thích nhiều nhất,
              hay còn được gọi là “Nước của sự sống” (Uisge Beatha). Rượu Whisky được sản xuất từ
              ngũ cốc, phổ biến gồm Single Malt Scotch Whisky, Single Grain Whisky, Blended Whisky
              hoặc Bourbon Mỹ.
            </p>

            {/* Price Table */}
            <div className="overflow-x-auto my-4">
              <table className="w-full max-w-[540px] border-collapse border border-[#e0e0e0] text-[14px]">
                <tbody>
                  {WHISKY_PRICE_TABLE.map((row) => (
                    <tr key={row.brand} className="border-b border-[#e0e0e0] even:bg-[#fafafa]">
                      <td className="py-2.5 px-4 font-semibold text-[#0a0a0a] border-r border-[#e0e0e0]">
                        {row.brand}
                      </td>
                      <td className="py-2.5 px-4 text-[#be1035] font-medium">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p>
              Tùy thuộc vào tên tuổi và chất lượng ủ của nhà sản xuất mà giá rượu whisky sẽ chênh
              lệch từ thấp đến cao. Việc lựa chọn những thương hiệu uy tín lâu năm giúp bạn sở hữu
              chai whisky vừa ngon ở mức giá hợp lý.
            </p>

            <h3 className="text-[17px] font-bold text-[#0a0a0a]">
              Địa Chỉ Mua Rượu Mạnh, Rượu Whisky Uy Tín:
            </h3>
            <p>
              Hầm Rượu Vang WINECELLAR.VN tự hào là nhà nhập khẩu và phân phối rượu mạnh chính hãng
              tại Việt Nam với bộ sưu tập phong phú từ Scotland, Pháp, Tây Ban Nha... Tất cả sản
              phẩm đều được nhập khẩu nguyên chai và bảo quản ở điều kiện nhiệt độ tối ưu.
            </p>
            <p>
              Quý khách liên hệ Hotline{' '}
              <a href="tel:0946698008" className="font-bold text-[#be1035] hover:underline">
                094 669 8008
              </a>{' '}
              để được tư vấn sản phẩm phù hợp và đặt hàng.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
