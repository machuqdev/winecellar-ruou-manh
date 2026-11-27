import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Gift,
  Home,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  ShoppingBasket,
  User,
  X,
} from 'lucide-react';
import { ASSETS, MAIN_NAV, QUICK_SEARCH_TAGS, formatVND } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export const Header: React.FC = () => {
  const { lang, setLang, cartCount, setMiniCartOpen, products, authUser, logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [activeMegaId, setActiveMegaId] = useState<string | null>(null);
  const [isSticky, setIsSticky] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsSticky(window.scrollY > 145);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const searchResults = searchQuery.trim()
    ? products
        .filter((p) => {
          const q = searchQuery.trim().toLowerCase();
          return (
            p.name.toLowerCase().includes(q) ||
            p.producer.toLowerCase().includes(q) ||
            p.country.toLowerCase().includes(q) ||
            p.spiritType.toLowerCase().includes(q)
          );
        })
        .slice(0, 6)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileSearchOpen(false);
    const q = searchQuery.trim();
    navigate(q ? `/ruou-manh-cao-cap?search=${encodeURIComponent(q)}` : '/ruou-manh-cao-cap');
  };

  return (
    <header id="header" className="w-full z-40 relative">
      {/* 1. Top Utility Bar (hide-for-sticky — scrolls away naturally) */}
      <div id="top-bar" className="bg-[#ededed] border-b border-[#e2e2e2] text-[12px] py-1.5">
        <div className="wcl-container flex flex-col md:flex-row items-center justify-between gap-1">
          <div className="hidden md:flex items-center gap-2.5 text-[12px] text-[#2d2b2b] shrink-0">
            {authUser ? (
              <>
                <span className="font-semibold text-[#0a0a0a] flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#be1035]" />
                  {authUser.name}
                </span>
                {authUser.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#be1035] text-white font-semibold text-[11px] hover:bg-[#990d23]"
                  >
                    <ShieldCheck className="w-3 h-3" />
                    Admin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1 text-gray-600 hover:text-[#be1035] cursor-pointer"
                >
                  <LogOut className="w-3 h-3" />
                  <span>{lang === 'vi' ? 'Đăng xuất' : 'Logout'}</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 font-medium hover:text-[#be1035]"
                >
                  <User className="w-3.5 h-3.5 text-[#be1035]" />
                  <span>{lang === 'vi' ? 'Đăng nhập' : 'Login'}</span>
                </Link>
                <span className="text-gray-300">|</span>
                <Link to="/admin" className="font-medium text-[#990d23] hover:underline">
                  Admin CMS
                </Link>
              </>
            )}
          </div>

          <div className="text-center leading-snug text-[#990d23]">
            <p className="m-0">
              For foreign customers, please Get in touch with us on{' '}
              <a
                href="https://open.kakao.com/o/sPyrGCvh"
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#990d23] hover:underline"
              >
                Kakaotalk
              </a>
            </p>
            <p className="m-0 text-[11.5px] font-medium">
              {lang === 'vi'
                ? 'Vui lòng thưởng thức có trách nhiệm. Sản phẩm không dành cho người dưới 18 tuổi, phụ nữ có thai và cho con bú. Không lái xe khi đã uống rượu, bia.'
                : 'Please enjoy responsibly. Not for persons under 18, pregnant or nursing women. Do not drink and drive.'}
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 text-[12.5px] text-[#0a0a0a] shrink-0">
            <button
              type="button"
              onClick={() => setLang('en')}
              className={`flex items-center gap-1.5 cursor-pointer hover:text-[#be1035] ${
                lang === 'en' ? 'font-bold text-[#be1035]' : ''
              }`}
            >
              <img src={ASSETS.flagEn} alt="English" className="w-4 h-3 object-cover" />
              <span>English</span>
            </button>
            <span className="text-gray-300">|</span>
            <button
              type="button"
              onClick={() => setLang('vi')}
              className={`flex items-center gap-1.5 cursor-pointer hover:text-[#be1035] ${
                lang === 'vi' ? 'font-bold text-[#be1035]' : ''
              }`}
            >
              <img src={ASSETS.flagVi} alt="Tiếng Việt" className="w-4 h-3 object-cover" />
              <span>Tiếng Việt</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Crimson Header (#masthead — hide-for-sticky on desktop, matches Flatsome!) */}
      <div id="masthead" className="bg-[#be1035] text-white">
        <div className="wcl-container h-[70px] md:h-[96px] flex items-center justify-between gap-4">
          {/* Mobile Left Search Button */}
          <button
            type="button"
            aria-label="Tìm kiếm"
            onClick={() => setMobileSearchOpen((v) => !v)}
            className="md:hidden p-2 text-white hover:opacity-80 cursor-pointer"
          >
            <Search className="w-6 h-6" />
          </button>

          {/* Gold-text Logo on Crimson Background */}
          <Link to="/" className="shrink-0 flex items-center">
            <img
              src={ASSETS.logoGold}
              alt="WINECELLAR.VN"
              className="h-[52px] md:h-[78px] w-auto object-contain"
            />
          </Link>

          {/* Desktop Search + Quick Links */}
          <div className="hidden md:flex flex-col flex-1 max-w-[600px] mx-auto" ref={searchContainerRef}>
            <form onSubmit={handleSearchSubmit} className="relative w-full">
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSearchFocused(true);
                }}
                placeholder={
                  lang === 'vi'
                    ? 'Tìm kiếm rượu mạnh, whisky, nhà sản xuất...'
                    : 'Search whisky, cognac, rum, producer...'
                }
                className="w-full h-[40px] pl-5 pr-12 rounded-full bg-white text-[#2d2b2b] text-[14px] placeholder:text-gray-400 focus:outline-none shadow-sm"
              />
              <button
                type="submit"
                aria-label="Submit"
                className="absolute right-1 top-1 w-[32px] h-[32px] rounded-full bg-[#be1035] text-white flex items-center justify-center hover:bg-[#990d23] transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              {/* Live Search Dropdown */}
              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-[46px] bg-white text-[#2d2b2b] rounded-lg shadow-2xl border border-gray-200 z-50 overflow-hidden wcl-mega-enter">
                  {searchResults.length > 0 ? (
                    <>
                      <div className="divide-y divide-gray-100 max-h-[380px] overflow-y-auto">
                        {searchResults.map((item) => (
                          <Link
                            key={item.id}
                            to={`/san-pham/${item.slug}`}
                            onClick={() => setSearchFocused(false)}
                            className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#fbf8f2] transition-colors"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-10 h-12 object-contain shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-[13.5px] font-semibold text-[#0a0a0a] truncate">
                                {item.name}
                              </p>
                              <p className="text-[12px] text-gray-500">
                                {item.producer} {item.abv ? `• ${item.abv}` : ''}
                              </p>
                            </div>
                            <span className="text-[13.5px] font-bold text-[#be1035] shrink-0">
                              {formatVND(item.price)}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2.5 text-center text-[13px] font-semibold text-[#be1035] bg-[#fbf8f2] hover:bg-[#f3ede0] border-t border-gray-200 cursor-pointer"
                      >
                        {lang === 'vi'
                          ? `Xem tất cả kết quả cho "${searchQuery}"`
                          : `View all results for "${searchQuery}"`}
                      </button>
                    </>
                  ) : (
                    <div className="p-4 text-center text-[13.5px] text-gray-500">
                      {lang === 'vi'
                        ? `Không tìm thấy sản phẩm khớp với "${searchQuery}"`
                        : `No products matched "${searchQuery}"`}
                    </div>
                  )}
                </div>
              )}
            </form>

            {/* Quick Keywords */}
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 mt-1.5 text-[12px] text-white/95">
              {QUICK_SEARCH_TAGS.map((tag) => (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => {
                    setSearchQuery(tag.query);
                    navigate(
                      tag.query
                        ? `/ruou-manh-cao-cap?search=${encodeURIComponent(tag.query)}`
                        : '/ruou-manh-cao-cap'
                    );
                  }}
                  className="hover:underline cursor-pointer text-white/95 hover:text-white"
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          {/* Right Cart Pill Button */}
          <button
            type="button"
            onClick={() => setMiniCartOpen(true)}
            className="bg-white text-[#990d23] hover:bg-[#fbf8f2] transition-colors rounded-full px-3.5 md:px-5 py-2 flex items-center gap-2 font-bold text-[13px] shadow-sm cursor-pointer shrink-0 relative"
          >
            <span className="hidden md:inline tracking-wide">
              {lang === 'vi' ? 'GIỎ HÀNG' : 'CART'}
            </span>
            <ShoppingBasket className="w-5 h-5 text-[#990d23]" />
            {cartCount > 0 && (
              <span className="ml-0.5 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 text-[11px] font-bold rounded-full bg-[#990d23] text-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Expandable Search */}
        {mobileSearchOpen && (
          <div className="md:hidden px-4 pb-3 bg-[#be1035]">
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm kiếm rượu mạnh..."
                className="w-full h-[38px] pl-4 pr-10 rounded-full bg-white text-[#2d2b2b] text-[13.5px] focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 w-[30px] h-[30px] rounded-full bg-[#be1035] text-white flex items-center justify-center"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Mobile Sub-bar (Hamburger + Flags) */}
        <div className="md:hidden bg-[#990d23] px-4 py-2 flex items-center justify-center gap-6 text-[12px] font-semibold uppercase tracking-wide border-t border-white/15">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Mở menu"
            className="p-1.5 rounded bg-white/15 text-white cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`flex items-center gap-1.5 text-white cursor-pointer ${
              lang === 'en' ? 'underline' : 'opacity-90'
            }`}
          >
            <img src={ASSETS.flagEn} alt="EN" className="w-4 h-3" />
            <span>ENGLISH</span>
          </button>
          <button
            type="button"
            onClick={() => setLang('vi')}
            className={`flex items-center gap-1.5 text-white cursor-pointer ${
              lang === 'vi' ? 'underline' : 'opacity-90'
            }`}
          >
            <img src={ASSETS.flagVi} alt="VI" className="w-4 h-3" />
            <span>TIẾNG VIỆT</span>
          </button>
        </div>
      </div>

      {/* 3. Desktop White Navigation Bar (#wide-nav — THIS IS THE STICKY BAR ON SCROLL!) */}
      {isSticky && <div className="hidden md:block h-[46px]" />}
      <nav
        id="wide-nav"
        className={`hidden md:block bg-white border-b border-[#ececec] z-40 transition-shadow ${
          isSticky
            ? 'fixed top-0 left-0 right-0 z-50 shadow-[0_3px_14px_rgba(0,0,0,0.09)] wcl-sticky-nav'
            : 'relative shadow-[0_1px_3px_rgba(0,0,0,0.04)]'
        }`}
      >
        <div className="wcl-container flex items-center justify-center relative">
          <ul className="flex items-center justify-center gap-1 lg:gap-5 m-0 p-0 list-none">
            {MAIN_NAV.map((item) => {
              const hasChildren = Boolean(item.children && item.children.length > 0);
              const isCurrent =
                (item.id === 'home' && location.pathname === '/') ||
                (item.id === 'spirits' && location.pathname.startsWith('/ruou-manh-cao-cap')) ||
                (item.id !== 'home' &&
                  item.id !== 'spirits' &&
                  location.pathname === item.to);
              return (
                <li
                  key={item.id}
                  className="relative"
                  onMouseEnter={() => hasChildren && setActiveMegaId(item.id)}
                  onMouseLeave={() => setActiveMegaId(null)}
                >
                  <Link
                    to={item.to}
                    className={`flex items-center gap-1.5 py-3 px-2 text-[13px] font-semibold uppercase tracking-[0.02em] transition-colors whitespace-nowrap ${
                      isCurrent
                        ? 'text-[#be1035]'
                        : 'text-[#4a4a4a] hover:text-[#be1035]'
                    }`}
                  >
                    {item.icon === 'home' && <Home className="w-4 h-4 text-[#990d23]" />}
                    {item.icon === 'gift' && <Gift className="w-4 h-4 text-[#990d23]" />}
                    {item.icon !== 'home' && (
                      <span>{lang === 'vi' ? item.label : item.labelEn}</span>
                    )}
                    {hasChildren && <ChevronDown className="w-3.5 h-3.5 opacity-60" />}
                  </Link>

                  {/* Mega / Dropdown Menu */}
                  {hasChildren && activeMegaId === item.id && (
                    <div className="absolute left-0 top-full min-w-[260px] max-w-[520px] bg-white border border-gray-200 shadow-xl rounded-b-md py-3 px-4 z-50 wcl-mega-enter">
                      <div
                        className={`grid gap-x-6 gap-y-2 ${
                          (item.children?.length || 0) > 8 ? 'grid-cols-2 w-[440px]' : 'grid-cols-1'
                        }`}
                      >
                        {item.children!.map((sub) => (
                          <Link
                            key={sub.label}
                            to={sub.to}
                            onClick={() => setActiveMegaId(null)}
                            className="text-[13px] text-[#2d2b2b] hover:text-[#be1035] hover:translate-x-0.5 transition-all py-1 border-b border-gray-100 last:border-b-0"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Compact Cart shortcut visible only when sticky nav is active */}
          {isSticky && (
            <button
              type="button"
              onClick={() => setMiniCartOpen(true)}
              className="absolute right-4 flex items-center gap-1.5 text-[12px] font-bold text-[#990d23] hover:text-[#be1035] cursor-pointer"
              aria-label="Mở giỏ hàng"
            >
              <ShoppingBasket className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#be1035] text-white text-[10.5px]">
                  {cartCount}
                </span>
              )}
            </button>
          )}
        </div>
      </nav>

      {/* Mobile Slide-in Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-[300px] max-w-[85vw] bg-[#990d23] text-white h-full overflow-y-auto z-10 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-white/15">
              <span className="font-bold tracking-wide text-[15px]">WINECELLAR.VN</span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-4 py-3 border-b border-white/15 flex items-center justify-between text-[13px]">
              {authUser ? (
                <>
                  <span>{authUser.name}</span>
                  <div className="flex items-center gap-3">
                    {authUser.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setMobileMenuOpen(false)}
                        className="underline font-bold text-[#f3d999]"
                      >
                        Admin
                      </Link>
                    )}
                    <button type="button" onClick={logout} className="underline">
                      Thoát
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-semibold underline"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-semibold text-[#f3d999] underline"
                  >
                    Admin CMS
                  </Link>
                </>
              )}
            </div>
            <div className="divide-y divide-white/15">
              {MAIN_NAV.map((item) => (
                <div key={item.id} className="px-4 py-3">
                  <Link
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block font-semibold text-[14px] uppercase text-white"
                  >
                    {lang === 'vi' ? item.label : item.labelEn}
                  </Link>
                  {item.children && (
                    <div className="mt-2 pl-3 space-y-1.5 border-l border-white/25">
                      {item.children.slice(0, 8).map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-[13px] text-white/85 hover:text-white"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
