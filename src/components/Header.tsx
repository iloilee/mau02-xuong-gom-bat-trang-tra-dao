import { Menu, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { href: '#tuyen-tap', label: 'Tuyển tập' },
  { href: '#tra-cu', label: 'Trà cụ' },
  { href: '#phoi-tra', label: 'Phối trà' },
  { href: '#nghe-nhan', label: 'Nghệ nhân' },
  { href: '#goc-tra', label: 'Góc trà' },
];

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#182B49]/12 bg-[#F5F7F6]/92 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Brand with red potter's seal */}
        <a
          href="#tuyen-tap"
          className="flex shrink-0 items-center gap-3 focus:outline-none"
          aria-label="Tĩnh Lạc — Trang chủ"
        >
          <span className="seal-stamp flex h-9 w-9 items-center justify-center rounded-sm bg-white text-sm font-semibold leading-none">
            TL
          </span>
          <span className="flex flex-col">
            <span className="font-display text-2xl font-semibold leading-none tracking-tight text-[#182B49]">
              Tĩnh Lạc
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-[#526175]">
              Bát Tràng · Trà Đạo
            </span>
          </span>
        </a>

        {/* Zone 2: Single-line editorial navigation */}
        <nav aria-label="Điều hướng chính" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[13px] font-medium tracking-[0.02em] text-[#2B3B52] transition-colors hover:text-[#182B49]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Tea basket + single primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Giỏ trà cụ (${cartCount} sản phẩm)`}
            className="relative inline-flex h-10 items-center gap-2 rounded-md border border-[#182B49]/16 bg-white px-3 text-[13px] font-medium text-[#182B49] transition-colors hover:border-[#182B49]/40"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Giỏ trà</span>
            <span className="tabular-nums font-semibold text-[#A63429]">
              ({cartCount})
            </span>
          </button>

          <a
            href="#dat-che-tac"
            className="hidden h-10 items-center whitespace-nowrap rounded-md bg-[#182B49] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#101E36] sm:inline-flex"
          >
            Đặt chế tác riêng
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#182B49]/16 bg-white text-[#182B49] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileOpen && (
        <div className="border-t border-[#182B49]/12 bg-white px-5 py-4 lg:hidden">
          <nav aria-label="Điều hướng di động" className="flex flex-col divide-y divide-[#182B49]/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-sm font-medium text-[#182B49]"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4">
              <a
                href="#dat-che-tac"
                onClick={() => setMobileOpen(false)}
                className="flex h-11 w-full items-center justify-center rounded-md bg-[#182B49] text-sm font-medium text-white"
              >
                Đặt chế tác riêng
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
