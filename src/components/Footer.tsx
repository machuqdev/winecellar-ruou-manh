import React from 'react';
import { Link } from 'react-router-dom';
import { SHOWROOMS, TRUST_STRIP } from '../data/siteContent';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { lang } = useStore();

  return (
    <footer className="w-full mt-10 pb-[60px] md:pb-[52px]">
      {/* 1. 5-Column Trust Strip (matches full_r1_s5_wait-cart.png) */}
      <section className="bg-white border-t border-b border-[#ececec] py-7">
        <div className="wcl-container grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {TRUST_STRIP.map((item) => (
            <div key={item.title} className="flex items-start gap-3.5">
              <div className="w-[54px] h-[54px] rounded-[10px] border border-[#f0e4e6] bg-[#fffafb] flex items-center justify-center shrink-0 p-2">
                <img src={item.icon} alt="" className="w-9 h-9 object-contain" />
              </div>
              <div>
                <h3 className="m-0 text-[13px] font-bold uppercase text-[#0a0a0a] leading-snug">
                  {lang === 'vi' ? item.title : item.titleEn}
                </h3>
                <p className="m-0 mt-1 text-[12.5px] text-[#4a4a4a] leading-snug">
                  {lang === 'vi' ? item.desc : item.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Main Gray Footer */}
      <section className="bg-[#f4f4f4] pt-10 pb-8 text-[13px] text-[#4a4a4a]">
        <div className="wcl-container">
          {/* Top Columns */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-7 pb-8 border-b border-[#e2e2e2]">
            {/* Company Info */}
            <div className="lg:col-span-2 space-y-2.5">
              <h4 className="m-0 text-[13.5px] font-bold uppercase text-[#0a0a0a]">
                CÔNG TY TNHH HẦM RƯỢU VIỆT NAM
              </h4>
              <p className="m-0 leading-relaxed">
                Địa chỉ: Số 78 Phố Vũ Phạm Hàm, Phường Yên Hòa, Thành Phố Hà Nội
                <br />
                Điện thoại:{' '}
                <a href="tel:0946698008" className="font-semibold text-[#be1035] hover:underline">
                  094 669 8008
                </a>
              </p>
              <p className="m-0 text-[12px] leading-relaxed text-[#555]">
                Giấy ĐKKD số: 0107950420 do Sở Kế hoạch và Đầu tư Thành phố Hà Nội cấp lần đầu ngày
                09/08/2017, đăng ký thay đổi lần thứ 5 ngày 20/10/2023. Giấy phép Phân Phối Rượu số:
                408/GP-BCT do Bộ Công Thương cấp ngày 28/09/2022.
              </p>

              {/* Social + Badges */}
              <div className="pt-2">
                <h4 className="m-0 mb-2 text-[13px] font-bold uppercase text-[#0a0a0a]">
                  {lang === 'vi' ? 'KẾT NỐI VỚI CHÚNG TÔI' : 'CONNECT WITH US'}
                </h4>
                <div className="flex items-center gap-2.5">
                  {[
                    { name: 'Facebook', href: 'https://www.facebook.com/winecellar.vn', label: 'f' },
                    { name: 'Instagram', href: 'https://www.instagram.com/winecellar.vn/', label: 'ig' },
                    { name: 'Pinterest', href: 'https://www.pinterest.com/winecellarvn/', label: 'P' },
                    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/winecellarvn-official', label: 'in' },
                    { name: 'YouTube', href: 'https://www.youtube.com/channel/UCqb8zkMFz-3AVfP0J2egQEQ', label: '▶' },
                  ].map((s) => (
                    <a
                      key={s.name}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Follow on ${s.name}`}
                      className="w-8 h-8 rounded border border-[#be1035] text-[#be1035] hover:bg-[#be1035] hover:text-white flex items-center justify-center font-bold text-[12px] transition-colors"
                    >
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* ẤN PHẨM */}
            <div>
              <h4 className="m-0 mb-3 text-[13px] font-bold uppercase text-[#0a0a0a]">ẤN PHẨM</h4>
              <ul className="space-y-2 m-0 p-0 list-none">
                <li>
                  <Link to="/qua-tang-doanh-nghiep" className="hover:text-[#be1035]">
                    Catalogue Tết 2027
                  </Link>
                </li>
                <li>
                  <Link to="/kien-thuc" className="hover:text-[#be1035]">
                    RIEDEL Pricelist
                  </Link>
                </li>
                <li>
                  <Link to="/kien-thuc" className="hover:text-[#be1035]">
                    Hướng Dẫn Sử Dụng Coravin
                  </Link>
                </li>
                <li>
                  <Link to="/kien-thuc" className="hover:text-[#be1035]">
                    Hướng Dẫn Thưởng Thức Whisky
                  </Link>
                </li>
              </ul>
            </div>

            {/* QUÀ TẶNG */}
            <div>
              <h4 className="m-0 mb-3 text-[13px] font-bold uppercase text-[#0a0a0a]">QUÀ TẶNG</h4>
              <ul className="space-y-2 m-0 p-0 list-none">
                <li>
                  <Link to="/qua-tang-doanh-nghiep" className="hover:text-[#be1035]">
                    Quà tặng tết
                  </Link>
                </li>
                <li>
                  <Link to="/qua-tang-doanh-nghiep" className="hover:text-[#be1035]">
                    Quà Tặng Doanh Nghiệp
                  </Link>
                </li>
                <li>
                  <Link to="/ruou-manh-cao-cap?cat=hop-ruou-vang-tet" className="hover:text-[#be1035]">
                    Quà Tặng Rượu Vang
                  </Link>
                </li>
                <li>
                  <Link to="/ruou-manh-cao-cap?cat=qua-tang-ruou-whisky" className="hover:text-[#be1035]">
                    Quà Tặng Rượu Mạnh
                  </Link>
                </li>
                <li>
                  <Link to="/qua-tang-doanh-nghiep" className="hover:text-[#be1035]">
                    Mẫu Hộp Quà + Túi Quà Tặng
                  </Link>
                </li>
              </ul>
            </div>

            {/* VỀ CÔNG TY */}
            <div>
              <h4 className="m-0 mb-3 text-[13px] font-bold uppercase text-[#0a0a0a]">
                VỀ CÔNG TY
              </h4>
              <ul className="space-y-2 m-0 p-0 list-none">
                <li>
                  <Link to="/lien-he" className="hover:text-[#be1035]">
                    Giới Thiệu Công Ty
                  </Link>
                </li>
                <li>
                  <Link to="/lien-he" className="hover:text-[#be1035]">
                    Tuyển Dụng
                  </Link>
                </li>
                <li>
                  <Link to="/nha-san-xuat" className="hover:text-[#be1035]">
                    Nhà Sản Xuất Đối Tác
                  </Link>
                </li>
              </ul>
            </div>

            {/* CHÍNH SÁCH & ĐIỀU KHOẢN */}
            <div>
              <h4 className="m-0 mb-3 text-[13px] font-bold uppercase text-[#0a0a0a]">
                CHÍNH SÁCH & ĐIỀU KHOẢN
              </h4>
              <ul className="space-y-2 m-0 p-0 list-none">
                <li>
                  <Link to="/lien-he" className="hover:text-[#be1035]">
                    Chính Sách Bảo Mật
                  </Link>
                </li>
                <li>
                  <Link to="/lien-he" className="hover:text-[#be1035]">
                    Chính Sách Đổi Trả
                  </Link>
                </li>
                <li>
                  <Link to="/lien-he" className="hover:text-[#be1035]">
                    Điều Khoản và Điều Kiện
                  </Link>
                </li>
                <li>
                  <Link to="/lien-he" className="hover:text-[#be1035]">
                    Chính Sách Mua Hàng và Thanh Toán
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* 3. Nationwide Store Network */}
          <div className="py-7 border-b border-[#e2e2e2]">
            <h3 className="m-0 mb-5 text-[14px] font-bold uppercase text-[#0a0a0a]">
              HỆ THỐNG CỬA HÀNG HẦM RƯỢU VANG WINECELLAR.VN TOÀN QUỐC
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {SHOWROOMS.map((group) => (
                <div key={group.city}>
                  <h4 className="m-0 mb-2 text-[13px] font-bold uppercase text-[#be1035]">
                    {group.city}
                  </h4>
                  <ul className="space-y-1.5 m-0 p-0 list-none text-[12.5px]">
                    {group.stores.map((st) => (
                      <li key={st.tel}>
                        {st.address} -{' '}
                        <a
                          href={`tel:${st.tel}`}
                          className="font-semibold text-[#0a0a0a] hover:text-[#be1035]"
                        >
                          {st.phone}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* 4. Quick Product Category Footer Links */}
          <div className="pt-6 pb-4">
            <h4 className="m-0 mb-3 text-[13px] font-bold uppercase text-[#0a0a0a]">SẢN PHẨM</h4>
            <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px]">
              {[
                { label: 'Rượu Whisky', to: '/ruou-manh-cao-cap?type=Single+Malt+Whisky' },
                { label: 'Rượu Cognac', to: '/ruou-manh-cao-cap?type=Cognac' },
                { label: 'Rượu Rum', to: '/ruou-manh-cao-cap?type=Rum' },
                { label: 'Rượu Gin', to: '/ruou-manh-cao-cap?type=Gin' },
                { label: 'Rượu Vermouth', to: '/ruou-manh-cao-cap?type=Vermouth' },
                { label: 'Rượu Single Malt', to: '/ruou-manh-cao-cap?type=Single+Malt+Whisky' },
                { label: 'GlenAllachie', to: '/ruou-manh-cao-cap?producer=the-glenallachie-distillery' },
                { label: 'Kilchoman', to: '/ruou-manh-cao-cap?producer=kilchoman' },
                { label: 'Glengoyne', to: '/ruou-manh-cao-cap?producer=glengoyne' },
                { label: 'Tamdhu', to: '/ruou-manh-cao-cap?producer=tamdhu' },
                { label: 'Glen Moray', to: '/ruou-manh-cao-cap?producer=glen-moray' },
                { label: 'Hunter Laing', to: '/ruou-manh-cao-cap?producer=hunter-laing-company' },
              ].map((l) => (
                <Link key={l.label} to={l.to} className="hover:text-[#be1035]">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Copyright */}
      <div className="bg-[#e8e8e8] py-3 text-center text-[12.5px] text-[#4a4a4a]">
        Copyright 2026 © <strong className="text-[#0a0a0a]">WINECELLAR.VN</strong>
      </div>
    </footer>
  );
};
