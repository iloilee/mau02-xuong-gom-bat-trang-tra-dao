import { ArrowUpRight, Flame, Droplets, Clock } from 'lucide-react';
import { useState } from 'react';
import type { CeramicProduct, ServingStyle, TeaType } from '../types/store';
import { calculateCeramicPrice, formatVnd, recommendTeaSet } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface TeaPairingSectionProps {
  products: CeramicProduct[];
  onSelectProduct: (product: CeramicProduct) => void;
}

const TEA_OPTIONS: Array<{ id: TeaType; name: string; origin: string }> = [
  { id: 'shan-tuyet', name: 'Trà Shan Tuyết Cổ Thụ', origin: 'Hà Giang · Suối Giàng' },
  { id: 'tan-cuong', name: 'Trà Tân Cương Thái Nguyên', origin: 'Búp non móc câu' },
  { id: 'tra-sen', name: 'Trà Sen Tây Hồ Ướp Gạo', origin: 'Hương thanh · Nhẹ vị' },
  { id: 'o-long', name: 'Trà Ô Long Cao Sơn', origin: 'Lâm Đồng · Mộc Châu' },
];

const SERVING_OPTIONS: Array<{ id: ServingStyle; label: string; guests: string }> = [
  { id: 'doc-am', label: 'Độc ẩm', guests: '1 – 2 người' },
  { id: 'doi-am', label: 'Đối ẩm', guests: '3 – 4 người' },
  { id: 'quan-am', label: 'Quần ẩm', guests: '6 – 8 người' },
];

export function TeaPairingSection({ products, onSelectProduct }: TeaPairingSectionProps) {
  const [teaType, setTeaType] = useState<TeaType>('shan-tuyet');
  const [servingStyle, setServingStyle] = useState<ServingStyle>('doi-am');

  const recommendation = recommendTeaSet(teaType, servingStyle);
  const matchedProducts = recommendation.recommendedProductIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is CeramicProduct => Boolean(p))
    .slice(0, 2);

  return (
    <section id="phoi-tra" className="scroll-mt-20 border-y border-[#182B49]/12 bg-[#F5F7F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#A63429]">
            Trà Đạo Tương Hợp
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#142238] sm:text-4xl">
            Gợi Ý Phối Ấm &amp; Men Theo Dòng Trà Bạn Thưởng
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#526175]">
            Chất đất, độ dày thành ấm và loại men quyết định trực tiếp đến độ thanh của hương và độ
            ngọt hậu của nước trà. Chọn dòng trà quen thuộc để nhận gợi ý chuẩn từ nghệ nhân Bát Tràng.
          </p>
        </div>

        {/* Split Interactive Studio: Pure Glaze White Controls + Deep Men Lam Cobalt Output */}
        <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-[#182B49]/15 lg:grid-cols-12">
          {/* Left Panel: Tea & Serving Controls */}
          <div className="bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#526175]">
                Bước 01 · Chọn dòng trà thưởng thức
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {TEA_OPTIONS.map((tea) => {
                  const active = teaType === tea.id;
                  return (
                    <button
                      key={tea.id}
                      type="button"
                      onClick={() => setTeaType(tea.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between rounded-md border px-4 py-3 text-left transition-colors ${
                        active
                          ? 'border-[#182B49] bg-[#182B49] text-white'
                          : 'border-[#182B49]/15 bg-[#F5F7F6]/60 text-[#142238] hover:border-[#182B49]/40'
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-semibold">{tea.name}</span>
                        <span
                          className={`mt-0.5 block text-xs ${
                            active ? 'text-[#C8D6E8]' : 'text-[#617185]'
                          }`}
                        >
                          {tea.origin}
                        </span>
                      </span>
                      <span
                        className={`text-xs font-medium ${
                          active ? 'text-white' : 'text-[#8B99AA]'
                        }`}
                      >
                        {active ? 'Đang chọn' : 'Chọn'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 border-t border-[#182B49]/10 pt-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#526175]">
                Bước 02 · Số người thường dùng trà
              </p>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {SERVING_OPTIONS.map((serving) => {
                  const active = servingStyle === serving.id;
                  return (
                    <button
                      key={serving.id}
                      type="button"
                      onClick={() => setServingStyle(serving.id)}
                      aria-pressed={active}
                      className={`rounded-md border px-3 py-3 text-center transition-colors ${
                        active
                          ? 'border-[#2F6B5E] bg-[#2F6B5E] text-white'
                          : 'border-[#182B49]/15 bg-[#F5F7F6]/60 text-[#142238] hover:border-[#182B49]/40'
                      }`}
                    >
                      <span className="block text-sm font-semibold">{serving.label}</span>
                      <span
                        className={`mt-0.5 block text-[11px] ${
                          active ? 'text-[#DCECE8]' : 'text-[#617185]'
                        }`}
                      >
                        {serving.guests}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Panel: Deep Men Lam Cobalt Recommendation Readout */}
          <div className="bg-[#14233C] p-6 text-white sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-4">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#9BB7D6]">
                Gợi ý từ Trà Nhân Tĩnh Lạc
              </span>
              <span className="text-xs text-[#D6E2F0]">
                {recommendation.teaName} · {recommendation.servingLabel}
              </span>
            </div>

            <h3 className="mt-5 font-display text-2xl font-semibold text-white sm:text-3xl">
              {recommendation.glazeTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#CBD7E6]">
              {recommendation.rationale}
            </p>

            {/* 3 Brewing Parameters */}
            <div className="mt-6 grid grid-cols-1 gap-3 border-y border-white/15 py-4 sm:grid-cols-3">
              <div className="flex items-start gap-2.5">
                <Droplets className="mt-0.5 h-4 w-4 shrink-0 text-[#8AC4B6]" aria-hidden="true" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#9BB7D6]">
                    Dung tích ấm
                  </div>
                  <div className="mt-0.5 text-sm font-semibold tabular-nums text-white">
                    {recommendation.idealCapacityMl}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Flame className="mt-0.5 h-4 w-4 shrink-0 text-[#8AC4B6]" aria-hidden="true" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#9BB7D6]">
                    Nhiệt độ nước
                  </div>
                  <div className="mt-0.5 text-sm font-semibold tabular-nums text-white">
                    {recommendation.waterTempC}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8AC4B6]" aria-hidden="true" />
                <div>
                  <div className="text-[11px] uppercase tracking-[0.14em] text-[#9BB7D6]">
                    Hãm trà chuẩn
                  </div>
                  <div className="mt-0.5 text-sm font-semibold tabular-nums text-white">
                    {recommendation.steepingTime}
                  </div>
                </div>
              </div>
            </div>

            {/* Recommended Products with 1-Click Configurator Trigger */}
            <div className="mt-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-[#9BB7D6]">
                Bộ trà cụ tương thích nhất
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {matchedProducts.map((item) => {
                  const price = calculateCeramicPrice(item.basePrice, 1, 0, item.discountPercent);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectProduct(item)}
                      className="group flex items-center gap-3.5 rounded-md border border-white/15 bg-white/6 p-3 text-left transition-colors hover:border-white/40 hover:bg-white/10"
                    >
                      <SafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className="h-16 w-16 shrink-0 rounded object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-semibold text-white">
                          {item.name}
                        </div>
                        <div className="mt-1 flex items-center justify-between text-xs text-[#C6D5E6]">
                          <span className="tabular-nums font-medium">
                            {formatVnd(price.finalPrice)}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[#8AC4B6] group-hover:text-white">
                            Tùy chọn
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
