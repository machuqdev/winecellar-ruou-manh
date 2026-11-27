import React, { useState } from 'react';
import { ChevronDown, ChevronUp, SlidersHorizontal, X } from 'lucide-react';
import { CASK_FILTERS, PRODUCER_FILTERS, VOLUME_FILTERS } from '../data/products';
import { PRICE_BRACKETS, formatVND } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export interface FilterState {
  minPrice: number | null;
  maxPrice: number | null;
  producer: string | null;
  volume: string | null;
  cask: string | null;
  spiritType: string | null;
  category: string | null;
  search: string;
}

interface SidebarFiltersProps {
  filters: FilterState;
  onChange: (next: Partial<FilterState>) => void;
  onReset: () => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

const Accordion: React.FC<{
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}> = ({ title, defaultOpen = false, children }) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#ececec] py-3">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between text-left font-bold text-[13.5px] uppercase tracking-[0.02em] text-[#0a0a0a] hover:text-[#be1035] cursor-pointer py-1"
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-gray-500 shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500 shrink-0" />
        )}
      </button>
      {open && <div className="mt-2.5">{children}</div>}
    </div>
  );
};

export const SidebarFilters: React.FC<SidebarFiltersProps> = ({
  filters,
  onChange,
  onReset,
  mobileOpen = false,
  onCloseMobile,
}) => {
  const { lang } = useStore();
  const [minInput, setMinInput] = useState<string>(
    filters.minPrice !== null ? String(filters.minPrice) : ''
  );
  const [maxInput, setMaxInput] = useState<string>(
    filters.maxPrice !== null ? String(filters.maxPrice) : ''
  );

  const handleApplyPrice = (e: React.FormEvent) => {
    e.preventDefault();
    const minVal = minInput.trim() ? Math.max(0, Number(minInput.replace(/\D/g, ''))) : null;
    const maxVal = maxInput.trim() ? Math.max(0, Number(maxInput.replace(/\D/g, ''))) : null;
    onChange({ minPrice: minVal, maxPrice: maxVal });
  };

  const hasActiveFilter =
    filters.minPrice !== null ||
    filters.maxPrice !== null ||
    filters.producer !== null ||
    filters.volume !== null ||
    filters.cask !== null ||
    filters.spiritType !== null ||
    filters.category !== null ||
    filters.search.trim() !== '';

  const content = (
    <div className="bg-white">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-[#ececec]">
        <div className="flex items-center gap-2 text-[17px] font-bold text-[#0a0a0a]">
          <SlidersHorizontal className="w-4 h-4 text-[#0a0a0a]" />
          <span>{lang === 'vi' ? 'Bộ lọc tìm kiếm' : 'Search Filters'}</span>
        </div>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => {
              setMinInput('');
              setMaxInput('');
              onReset();
            }}
            className="text-[12px] font-medium text-[#be1035] hover:underline cursor-pointer"
          >
            {lang === 'vi' ? 'Xóa lọc' : 'Clear'}
          </button>
        )}
      </div>

      {/* 1. Lọc theo khoảng giá */}
      <Accordion title={lang === 'vi' ? 'LỌC THEO KHOẢNG GIÁ' : 'FILTER BY PRICE'} defaultOpen={false}>
        <ul className="space-y-1.5 m-0 p-0 list-none">
          {PRICE_BRACKETS.map((b) => {
            const active = filters.minPrice === b.min && filters.maxPrice === b.max;
            return (
              <li key={b.id}>
                <button
                  type="button"
                  onClick={() => {
                    if (active) {
                      onChange({ minPrice: null, maxPrice: null });
                    } else {
                      onChange({ minPrice: b.min, maxPrice: b.max });
                      setMinInput(String(b.min));
                      setMaxInput(b.max ? String(b.max) : '');
                    }
                  }}
                  className={`text-[13.5px] text-left w-full py-0.5 cursor-pointer transition-colors ${
                    active ? 'text-[#be1035] font-semibold' : 'text-[#2d2b2b] hover:text-[#be1035]'
                  }`}
                >
                  {lang === 'vi' ? b.label : b.labelEn}
                </button>
              </li>
            );
          })}
        </ul>
      </Accordion>

      {/* 2. Nhập giá bạn muốn tìm (open by default matching screenshot) */}
      <Accordion title={lang === 'vi' ? 'NHẬP GIÁ BẠN MUỐN TÌM' : 'CUSTOM PRICE RANGE'} defaultOpen={true}>
        <form onSubmit={handleApplyPrice} className="space-y-2.5">
          <input
            type="number"
            min={0}
            step={50000}
            value={minInput}
            onChange={(e) => setMinInput(e.target.value)}
            placeholder={lang === 'vi' ? 'Giá thấp nhất' : 'Min price (VND)'}
            className="w-full h-[38px] px-3 text-[13.5px] border border-[#ddd] rounded focus:outline-none focus:border-[#be1035]"
          />
          <input
            type="number"
            min={0}
            step={50000}
            value={maxInput}
            onChange={(e) => setMaxInput(e.target.value)}
            placeholder={lang === 'vi' ? 'Giá cao nhất' : 'Max price (VND)'}
            className="w-full h-[38px] px-3 text-[13.5px] border border-[#ddd] rounded focus:outline-none focus:border-[#be1035]"
          />
          <button
            type="submit"
            className="w-full h-[38px] bg-[#be1035] hover:bg-[#990d23] text-white font-semibold text-[13px] uppercase rounded transition-colors cursor-pointer"
          >
            {lang === 'vi' ? 'LỌC' : 'FILTER'}
          </button>
          <p className="text-[12.5px] text-gray-600 m-0">
            {lang === 'vi' ? 'Giá:' : 'Price:'}{' '}
            {filters.minPrice !== null || filters.maxPrice !== null
              ? `${formatVND(filters.minPrice ?? 0)} — ${
                  filters.maxPrice !== null ? formatVND(filters.maxPrice) : '∞'
                }`
              : '—'}
          </p>
        </form>
      </Accordion>

      {/* 3. Nhà sản xuất */}
      <Accordion title={lang === 'vi' ? 'NHÀ SẢN XUẤT' : 'PRODUCER'} defaultOpen={false}>
        <ul className="space-y-1.5 max-h-[260px] overflow-y-auto wcl-scroll pr-1 m-0 p-0 list-none">
          {PRODUCER_FILTERS.map((p) => {
            const active = filters.producer === p.slug;
            return (
              <li key={p.slug} className="flex items-center justify-between text-[13px]">
                <button
                  type="button"
                  onClick={() => onChange({ producer: active ? null : p.slug })}
                  className={`text-left cursor-pointer transition-colors ${
                    active ? 'text-[#be1035] font-semibold' : 'text-[#2d2b2b] hover:text-[#be1035]'
                  }`}
                >
                  {p.name}
                </button>
                <span className="text-gray-400 text-[12px]">({p.count})</span>
              </li>
            );
          })}
        </ul>
      </Accordion>

      {/* 4. Dung tích */}
      <Accordion title={lang === 'vi' ? 'DUNG TÍCH' : 'VOLUME'} defaultOpen={false}>
        <ul className="space-y-1.5 m-0 p-0 list-none">
          {VOLUME_FILTERS.map((v) => {
            const active = filters.volume?.toLowerCase() === v.label.toLowerCase();
            return (
              <li key={v.label} className="flex items-center justify-between text-[13px]">
                <button
                  type="button"
                  onClick={() => onChange({ volume: active ? null : v.label })}
                  className={`text-left cursor-pointer transition-colors ${
                    active ? 'text-[#be1035] font-semibold' : 'text-[#2d2b2b] hover:text-[#be1035]'
                  }`}
                >
                  {v.label}
                </button>
                <span className="text-gray-400 text-[12px]">({v.count})</span>
              </li>
            );
          })}
        </ul>
      </Accordion>

      {/* 5. Cask Number */}
      <Accordion title="CASK NUMBER" defaultOpen={false}>
        <ul className="space-y-1.5 m-0 p-0 list-none">
          {CASK_FILTERS.map((c) => {
            const active = filters.cask === c.label;
            return (
              <li key={c.label} className="flex items-center justify-between text-[13px]">
                <button
                  type="button"
                  onClick={() => onChange({ cask: active ? null : c.label })}
                  className={`text-left cursor-pointer transition-colors ${
                    active ? 'text-[#be1035] font-semibold' : 'text-[#2d2b2b] hover:text-[#be1035]'
                  }`}
                >
                  #{c.label}
                </button>
                <span className="text-gray-400 text-[12px]">({c.count})</span>
              </li>
            );
          })}
        </ul>
      </Accordion>

      {/* 6. Loại rượu (Spirit Category quick filter) */}
      <Accordion title={lang === 'vi' ? 'DÒNG RƯỢU MẠNH' : 'SPIRIT TYPE'} defaultOpen={false}>
        <ul className="space-y-1.5 m-0 p-0 list-none">
          {['Single Malt Whisky', 'Cognac', 'Rum', 'Gin', 'Vermouth'].map((st) => {
            const active = filters.spiritType === st;
            return (
              <li key={st}>
                <button
                  type="button"
                  onClick={() => onChange({ spiritType: active ? null : st })}
                  className={`text-[13px] text-left cursor-pointer transition-colors ${
                    active ? 'text-[#be1035] font-semibold' : 'text-[#2d2b2b] hover:text-[#be1035]'
                  }`}
                >
                  {st}
                </button>
              </li>
            );
          })}
        </ul>
      </Accordion>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[270px] shrink-0">{content}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={onCloseMobile} />
          <div className="relative w-[300px] max-w-[85vw] bg-white h-full overflow-y-auto p-5 z-10 shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={onCloseMobile}
                className="p-1 text-gray-600 hover:text-[#be1035]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
          </div>
        </div>
      )}
    </>
  );
};
