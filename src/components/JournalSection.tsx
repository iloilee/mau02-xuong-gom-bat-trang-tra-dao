import { ArrowUpRight } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../data/catalog';
import type { JournalArticle } from '../types/store';
import { SafeImage } from './SafeImage';

interface JournalSectionProps {
  onSelectArticle: (article: JournalArticle) => void;
}

export function JournalSection({ onSelectArticle }: JournalSectionProps) {
  const [leadArticle, ...sideArticles] = JOURNAL_ARTICLES;

  return (
    <section id="goc-tra" className="scroll-mt-20 bg-[#F5F7F6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#182B49]/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#2F6B5E]">
              Góc Trà &amp; Di Sản Gốm
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#142238] sm:text-4xl">
              Ghi Chép Từ Lò Gốm &amp; Trà Thất
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#526175]">
            Cẩm nang phân biệt men lam vẽ tay, cách dưỡng ấm Tử Sa lên nước và văn hóa chọn quà trà đạo.
          </p>
        </div>

        {/* Asymmetric Editorial Grid: 1 Featured Lead (7 cols) + 2 Stacked Articles (5 cols) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Featured Lead Article */}
          <article className="group flex flex-col overflow-hidden rounded-lg border border-[#182B49]/12 bg-white lg:col-span-7">
            <button
              type="button"
              onClick={() => onSelectArticle(leadArticle)}
              className="aspect-[16/10] w-full overflow-hidden bg-[#E8ECEA] text-left"
            >
              <SafeImage
                src={leadArticle.image}
                alt={leadArticle.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-[#526175]">
                  <span className="text-[#A63429]">{leadArticle.tag}</span>
                  <span aria-hidden="true">·</span>
                  <span>{leadArticle.readMinutes} phút đọc</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#142238] sm:text-3xl">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(leadArticle)}
                    className="text-left transition-colors hover:text-[#2F6B5E]"
                  >
                    {leadArticle.title}
                  </button>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#526175]">
                  {leadArticle.excerpt}
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#182B49]/10 pt-4 text-xs">
                <span className="text-[#6B7A8F]">{leadArticle.publishedDate}</span>
                <button
                  type="button"
                  onClick={() => onSelectArticle(leadArticle)}
                  className="inline-flex items-center gap-1 font-semibold text-[#182B49] hover:text-[#A63429]"
                >
                  Đọc bài viết
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>

          {/* Two Stacked Side Articles */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {sideArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-1 flex-col overflow-hidden rounded-lg border border-[#182B49]/12 bg-white sm:flex-row lg:flex-col"
              >
                <button
                  type="button"
                  onClick={() => onSelectArticle(article)}
                  className="aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#E8ECEA] sm:w-44 lg:aspect-[16/8] lg:w-full"
                >
                  <SafeImage
                    src={article.image}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#526175]">
                      <span className="text-[#2F6B5E]">{article.tag}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readMinutes} phút đọc</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-[#142238]">
                      <button
                        type="button"
                        onClick={() => onSelectArticle(article)}
                        className="text-left transition-colors hover:text-[#2F6B5E]"
                      >
                        {article.title}
                      </button>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#526175]">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs">
                    <span className="text-[#6B7A8F]">{article.publishedDate}</span>
                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="inline-flex items-center gap-1 font-semibold text-[#182B49] hover:text-[#A63429]"
                    >
                      Đọc tiếp
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
