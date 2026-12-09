import { MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#111F38] text-[#D7E1EE]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-white/12 pb-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="seal-stamp flex h-9 w-9 items-center justify-center rounded-sm bg-[#182B49] text-sm font-semibold text-[#E87A6E] border-[#E87A6E]">
                TL
              </span>
              <div>
                <div className="font-display text-2xl font-semibold leading-none text-white">
                  Tĩnh Lạc
                </div>
                <div className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#9EB2CB]">
                  Gốm Sứ Bát Tràng &amp; Trà Đạo
                </div>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#A7B9CE]">
              Xưởng chế tác gốm sứ men lam vẽ tay, trà cụ men rạn bọc đồng và ấm Tử Sa đất phù sa
              trực tiếp từ làng nghề Bát Tràng, phục vụ trà nhân và quà tặng ngoại giao.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8AC4B6]">
              Khám Phá
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[#C3D2E3]">
              <li>
                <a href="#tuyen-tap" className="transition-colors hover:text-white">
                  Tuyển tập thu đông
                </a>
              </li>
              <li>
                <a href="#tra-cu" className="transition-colors hover:text-white">
                  Danh mục trà cụ
                </a>
              </li>
              <li>
                <a href="#phoi-tra" className="transition-colors hover:text-white">
                  Phối ấm theo loại trà
                </a>
              </li>
              <li>
                <a href="#nghe-nhan" className="transition-colors hover:text-white">
                  Nghệ nhân &amp; Quy trình lò
                </a>
              </li>
              <li>
                <a href="#dat-che-tac" className="transition-colors hover:text-white">
                  Đặt chế tác quà tặng riêng
                </a>
              </li>
            </ul>
          </div>

          {/* Tea Room Locations */}
          <div className="lg:col-span-5">
            <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8AC4B6]">
              Xưởng Lò &amp; Trà Thất Trưng Bày
            </h4>
            <div className="mt-4 space-y-3.5 text-sm text-[#C3D2E3]">
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8AC4B6]" aria-hidden="true" />
                <span>
                  <strong className="font-medium text-white">Xưởng Bát Tràng:</strong> Xóm 2, Làng
                  cổ Bát Tràng, Huyện Gia Lâm, Hà Nội (08:30 – 18:00)
                </span>
              </p>
              <p className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8AC4B6]" aria-hidden="true" />
                <span>
                  <strong className="font-medium text-white">Trà Thất Sài Gòn:</strong> 118 Trương
                  Định, Phường Võ Thị Sáu, Quận 3, TP.HCM
                </span>
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-xs text-[#9EB2CB]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#8AC4B6]" aria-hidden="true" />
                  0904 682 128
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#8AC4B6]" aria-hidden="true" />
                  xinchao@tinhlac.vn
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-[#899EB8] sm:flex-row">
          <p>© 2026 Tĩnh Lạc — Gốm Sứ Bát Tràng &amp; Trà Đạo Thủ Công.</p>
          <p>Bảo hành men vĩnh viễn · Giao hàng bảo hiểm vỡ toàn quốc</p>
        </div>
      </div>
    </footer>
  );
}
