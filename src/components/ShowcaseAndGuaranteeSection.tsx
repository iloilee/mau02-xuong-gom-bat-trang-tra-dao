import { ArrowRight, Star } from 'lucide-react';
import { COLLECTOR_REVIEWS, KILN_CHAPTERS } from '../data/catalog';
import type { CeramicProduct } from '../types/store';
import { SafeImage } from './SafeImage';

interface ShowcaseAndGuaranteeSectionProps {
  products: CeramicProduct[];
  onSelectProduct: (product: CeramicProduct) => void;
}

export function ShowcaseAndGuaranteeSection({
  products,
  onSelectProduct,
}: ShowcaseAndGuaranteeSectionProps) {
  return (
    <section id="nghe-nhan" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Artisan Kiln Narrative */}
        <div className="grid grid-cols-1 gap-8 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#2F6B5E]">
              Kỹ Nghệ Làng Cổ Bát Tràng
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#142238] sm:text-4xl">
              Bốn Chương Lửa &amp; Đất Từ Đôi Tay Nghệ Nhân
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#526175] lg:col-span-6 lg:pl-8">
            Không sử dụng khuôn ép hàng loạt hay mực in decal công nghiệp. Mỗi ấm trà tại lò Tĩnh
            Lạc trải qua hơn 18 ngày chọn đất, chuốt tay, hong gió tự nhiên và nung khử hai lửa để
            đạt độ thanh vang đặc trưng của sứ cổ Gia Lâm.
          </p>
        </div>

        {/* Wide Artisan Potter's Wheel Feature Photograph */}
        <figure className="overflow-hidden rounded-lg border border-[#182B49]/12 bg-[#F5F7F6]">
          <div className="aspect-[16/9] max-h-[500px] w-full overflow-hidden">
            <SafeImage
              src="./src/assets/images/battrang_artisan_wheel_1796857213544.jpg"
              alt="Nghệ nhân gốm sứ Bát Tràng chuốt tay thân ấm trà trên bàn xoay truyền thống"
              className="h-full w-full object-cover"
            />
          </div>
          <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#182B49]/10 bg-[#F5F7F6] px-5 py-3 text-xs text-[#526175]">
            <span>Nghệ nhân Trần Văn Hòa — 26 năm tạo dáng ấm trà bàn xoay tại xóm 2, Bát Tràng</span>
            <span className="uppercase tracking-[0.14em] text-[#182B49]">Thủ công 100%</span>
          </figcaption>
        </figure>

        {/* 4-Chapter Hairline Timeline */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-b border-[#182B49]/12 pb-14 md:grid-cols-2 lg:grid-cols-4">
          {KILN_CHAPTERS.map((chapter) => (
            <div key={chapter.number} className="border-t border-[#182B49]/20 pt-5">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl font-semibold text-[#A63429] tabular-nums">
                  {chapter.number}.
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#2F6B5E]">
                  {chapter.subtitle}
                </span>
              </div>
              <h3 className="mt-3 font-display text-2xl font-semibold text-[#142238]">
                {chapter.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#526175]">{chapter.description}</p>
            </div>
          ))}
        </div>

        {/* Collector Testimonials */}
        <div className="pt-14">
          <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#526175]">
                Trà Nhân &amp; Đối Tác Sưu Tầm
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#142238]">
                Cảm Nhận Từ Những Không Gian Thưởng Trà
              </h3>
            </div>
            <span className="text-xs text-[#526175]">4.9 / 5.0 từ 290+ bộ trà đã bàn giao</span>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {COLLECTOR_REVIEWS.map((review) => {
              const linkedProduct = products.find((p) => p.id === review.productId);
              return (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-lg border border-[#182B49]/12 bg-[#F5F7F6]/65 p-6"
                >
                  <div>
                    <div className="flex items-center gap-1" aria-label={`${review.rating} trên 5 sao`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-[#A63429] text-[#A63429]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <p className="mt-4 font-display text-xl italic leading-relaxed text-[#142238]">
                      “{review.quote}”
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#182B49]/10 pt-4">
                    <div className="text-sm font-semibold text-[#142238]">{review.collectorName}</div>
                    <div className="mt-0.5 text-xs text-[#526175]">
                      {review.role} · {review.location}
                    </div>
                    {linkedProduct && (
                      <button
                        type="button"
                        onClick={() => onSelectProduct(linkedProduct)}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#182B49] underline decoration-[#182B49]/35 underline-offset-4 transition-colors hover:text-[#A63429] hover:decoration-[#A63429]"
                      >
                        Xem trà cụ này ({linkedProduct.code})
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
