import { ArrowRight } from 'lucide-react';
import { SafeImage } from './SafeImage';

const CRAFT_SPECS = [
  {
    figure: '1.280°C',
    label: 'Hỏa Biến Lò Khử',
    detail: 'Xương sứ đanh chắc, gõ vang thanh như chuông đồng.',
  },
  {
    figure: '100%',
    label: 'Vẽ Tay Bút Lông',
    detail: 'Mực cô-ban vẽ dưới lớp men tro, không in decal công nghiệp.',
  },
  {
    figure: '0% Chì',
    label: 'Men Tro Tự Nhiên',
    detail: 'An toàn tuyệt đối khi pha trà sôi ở nhiệt độ cao mỗi ngày.',
  },
  {
    figure: 'Trọn Đời',
    label: 'Bảo Hành Sắc Men',
    detail: 'Cam kết không phai hoa văn, đóng hộp gỗ chứng thư nghệ nhân.',
  },
];

export function HeroSection() {
  return (
    <section id="tuyen-tap" className="scroll-mt-20 border-b border-[#182B49]/12 bg-[#F5F7F6]">
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
        {/* Asymmetric museum-editorial masthead */}
        <div className="grid grid-cols-1 gap-8 pb-9 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium uppercase tracking-[0.18em] text-[#526175]">
              <span className="whitespace-nowrap text-[#A63429]">Xưởng Gốm Bát Tràng</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Tuyển Tập Thu Đông</span>
            </div>
            <h1 className="font-display text-4xl font-semibold leading-[1.06] text-[#142238] sm:text-5xl lg:text-[3.75rem]">
              Hồn Đất Sông Hồng Trong Từng Tuần Trà Tĩnh Tại
            </h1>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <p className="text-sm leading-relaxed text-[#425268] sm:text-[15px]">
              Tĩnh Lạc gìn giữ kỹ nghệ chuốt tay bàn xoay và vẽ tay men lam cổ tại làng gốm Bát
              Tràng. Mỗi bộ trà cụ được nung khử ở 1.280°C để giữ trọn hương trà Việt và đồng hành
              cùng trà thất qua nhiều thế hệ.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <a
                href="#tra-cu"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-[#182B49] px-5 text-sm font-medium text-white transition-colors hover:bg-[#101E36]"
              >
                Khám phá bộ trà cụ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#phoi-tra"
                className="inline-flex items-center gap-1.5 border-b border-[#182B49]/40 pb-1 text-sm font-medium text-[#182B49] transition-colors hover:border-[#A63429] hover:text-[#A63429]"
              >
                Chọn ấm theo loại trà
              </a>
            </div>
          </div>
        </div>

        {/* Full-width 16:9 panoramic tea ceremony gallery frame */}
        <figure className="overflow-hidden rounded-lg border border-[#182B49]/12 bg-white">
          <div className="aspect-[16/9] w-full overflow-hidden bg-[#E8ECEA]">
            <SafeImage
              src="./src/assets/images/battrang_hero_tea_ceremony_1796857211059.jpg"
              alt="Nghi lễ rót trà đạo bằng ấm gốm men lam Bát Tràng và chén men ngọc Celadon trên bàn gỗ sáng"
              className="h-full w-full object-cover"
              loading="eager"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#182B49]/10 bg-white px-5 py-3 text-xs text-[#526175]">
            <span>
              <strong className="font-medium text-[#182B49]">Tác phẩm 01</strong> — Bộ Trà Đạo Tĩnh
              Lạc phối ấm men lam cổ &amp; chén men ngọc Celadon
            </span>
            <span className="tabular-nums uppercase tracking-[0.14em] text-[#2F6B5E]">
              Lò Gia Lâm · 1.280°C
            </span>
          </figcaption>
        </figure>

        {/* Hairline-divided 4-column Craftsmanship Specification Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-[#182B49]/12 border-y border-[#182B49]/12 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {CRAFT_SPECS.map((spec) => (
            <div key={spec.label} className="px-1 py-5 sm:px-5 lg:py-6 lg:first:pl-0 lg:last:pr-0">
              <div className="font-display text-2xl font-semibold text-[#182B49] tabular-nums">
                {spec.figure}
              </div>
              <div className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#2F6B5E]">
                {spec.label}
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#526175]">{spec.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
