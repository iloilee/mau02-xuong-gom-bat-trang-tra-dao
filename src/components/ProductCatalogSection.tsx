import { Search, SlidersHorizontal, Star } from 'lucide-react';
import { CERAMIC_CATEGORIES } from '../data/catalog';
import type { CeramicCategory, CeramicProduct, CeramicSortBy } from '../types/store';
import { calculateCeramicPrice, filterCeramics, formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface ProductCatalogSectionProps {
  products: CeramicProduct[];
  selectedCategory: CeramicCategory;
  searchQuery: string;
  sortBy: CeramicSortBy;
  onCategoryChange: (category: CeramicCategory) => void;
  onSearchChange: (value: string) => void;
  onSortChange: (value: CeramicSortBy) => void;
  onSelectProduct: (product: CeramicProduct) => void;
}

export function ProductCatalogSection({
  products,
  selectedCategory,
  searchQuery,
  sortBy,
  onCategoryChange,
  onSearchChange,
  onSortChange,
  onSelectProduct,
}: ProductCatalogSectionProps) {
  const filtered = filterCeramics(products, {
    category: selectedCategory,
    query: searchQuery,
    sortBy,
  });

  const getCategoryCount = (catId: CeramicCategory) =>
    catId === 'all'
      ? products.length
      : products.filter((item) => item.category === catId).length;

  return (
    <section id="tra-cu" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#182B49]/12 pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#2F6B5E]">
              Danh Mục Tuyển Chọn
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#142238] sm:text-4xl">
              Gốm Sứ &amp; Trà Cụ Thủ Công
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#526175]">
            Mỗi tác phẩm đều có thể tùy chọn dung tích ấm theo số người thưởng trà và sắc men phù
            hợp với không gian trà thất.
          </p>
        </div>

        {/* Distinct Gallery Layout: Left Vertical Filter Rail + Right 2-Col Museum Cards */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Filter Sidebar */}
          <aside className="lg:col-span-3">
            <div className="space-y-7 lg:sticky lg:top-24">
              {/* Search Box */}
              <div>
                <label
                  htmlFor="ceramic-search"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-[#526175]"
                >
                  Tìm kiếm tác phẩm
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7A8F]"
                    aria-hidden="true"
                  />
                  <input
                    id="ceramic-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Men lam, Tử Sa, TL-001..."
                    className="h-10 w-full rounded-md border border-[#182B49]/18 bg-[#F5F7F6] pl-9 pr-3 text-sm text-[#142238] placeholder:text-[#7D8B9E] focus:border-[#182B49] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Vertical Category List */}
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#526175]">
                  Dòng Men &amp; Chất Gốm
                </p>
                <div
                  role="tablist"
                  aria-label="Lọc theo dòng gốm"
                  className="divide-y divide-[#182B49]/10 border-y border-[#182B49]/12"
                >
                  {CERAMIC_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => onCategoryChange(cat.id)}
                        className={`flex w-full items-center justify-between py-3 text-left transition-colors ${
                          active
                            ? 'text-[#182B49]'
                            : 'text-[#526175] hover:text-[#182B49]'
                        }`}
                      >
                        <span className="pr-3">
                          <span
                            className={`block text-sm ${
                              active ? 'font-semibold text-[#182B49]' : 'font-medium'
                            }`}
                          >
                            {cat.label}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#738398]">
                            {cat.subtitle}
                          </span>
                        </span>
                        <span
                          className={`tabular-nums text-xs ${
                            active ? 'font-semibold text-[#A63429]' : 'text-[#738398]'
                          }`}
                        >
                          {String(getCategoryCount(cat.id)).padStart(2, '0')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sort Select */}
              <div>
                <label
                  htmlFor="ceramic-sort"
                  className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#526175]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Sắp xếp theo
                </label>
                <select
                  id="ceramic-sort"
                  value={sortBy}
                  onChange={(e) => onSortChange(e.target.value as CeramicSortBy)}
                  className="h-10 w-full rounded-md border border-[#182B49]/18 bg-[#F5F7F6] px-3 text-sm text-[#142238] focus:border-[#182B49] focus:bg-white focus:outline-none"
                >
                  <option value="featured">Tuyển chọn nghệ nhân</option>
                  <option value="price-asc">Giá từ thấp đến cao</option>
                  <option value="price-desc">Giá từ cao đến thấp</option>
                  <option value="rating">Đánh giá cao nhất</option>
                </select>
              </div>
            </div>
          </aside>

          {/* Right 2-Column Gallery Product Grid */}
          <div className="lg:col-span-9">
            <div className="mb-5 flex items-center justify-between text-xs text-[#526175]">
              <span>
                Hiển thị <strong className="font-semibold text-[#142238]">{filtered.length}</strong>{' '}
                tác phẩm phù hợp
              </span>
              {(selectedCategory !== 'all' || searchQuery.trim() !== '') && (
                <button
                  type="button"
                  onClick={() => {
                    onCategoryChange('all');
                    onSearchChange('');
                  }}
                  className="font-medium text-[#A63429] underline underline-offset-4 hover:text-[#182B49]"
                >
                  Đặt lại bộ lọc
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-lg border border-[#182B49]/12 bg-[#F5F7F6] px-6 py-14 text-center">
                <p className="font-display text-2xl font-semibold text-[#142238]">
                  Không tìm thấy tác phẩm phù hợp
                </p>
                <p className="mt-2 text-sm text-[#526175]">
                  Thử tìm theo từ khóa khác như “Men Lam”, “Tử Sa” hoặc xem toàn bộ tuyển tập.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onCategoryChange('all');
                    onSearchChange('');
                  }}
                  className="mt-5 inline-flex h-10 items-center rounded-md bg-[#182B49] px-4 text-sm font-medium text-white hover:bg-[#101E36]"
                >
                  Xem toàn bộ tuyển tập
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
                {filtered.map((product) => {
                  const defaultCap = product.capacities[1] ?? product.capacities[0];
                  const price = calculateCeramicPrice(
                    product.basePrice,
                    defaultCap.priceMultiplier,
                    0,
                    product.discountPercent,
                  );

                  return (
                    <article
                      key={product.id}
                      className="group flex flex-col overflow-hidden rounded-lg border border-[#182B49]/12 bg-[#F5F7F6]/45 transition-colors hover:border-[#182B49]/35"
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#E8ECEA] text-left focus:outline-none"
                      >
                        <SafeImage
                          src={product.image}
                          alt={product.imageAlt}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </button>

                      <div className="flex flex-1 flex-col p-5 sm:p-6">
                        {/* Unboxed gallery metadata */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#526175]">
                          <span>
                            {product.code} · {product.glazeFamily} · {product.firingTemp}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[#182B49] tabular-nums">
                            <Star
                              className="h-3.5 w-3.5 fill-[#A63429] text-[#A63429]"
                              aria-hidden="true"
                            />
                            {product.rating.toFixed(1)}
                          </span>
                        </div>

                        <h3 className="mt-2.5 font-display text-2xl font-semibold leading-snug text-[#142238]">
                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="text-left transition-colors hover:text-[#2F6B5E]"
                          >
                            {product.name}
                          </button>
                        </h3>

                        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#526175]">
                          {product.shortDesc}
                        </p>

                        {/* Glaze swatches preview */}
                        <div className="mt-4 flex items-center gap-2 text-xs text-[#526175]">
                          <span className="flex items-center gap-1.5">
                            {product.glazes.map((g) => (
                              <span
                                key={g.id}
                                title={g.name}
                                className="h-3.5 w-3.5 rounded-full border border-[#182B49]/20"
                                style={{ backgroundColor: g.swatchHex }}
                              />
                            ))}
                          </span>
                          <span>{product.glazes.length} sắc men · {product.capacities.length} dung tích</span>
                        </div>

                        <div className="mt-auto flex items-end justify-between gap-3 border-t border-[#182B49]/10 pt-5">
                          <div>
                            <div className="text-[11px] text-[#6B7A8F]">Giá tiêu chuẩn từ</div>
                            <div className="mt-0.5 flex items-baseline gap-2 tabular-nums">
                              <span className="text-lg font-semibold text-[#182B49]">
                                {formatVnd(price.finalPrice)}
                              </span>
                              {price.savings > 0 && (
                                <span className="text-xs text-[#8A97A8] line-through">
                                  {formatVnd(price.originalPrice)}
                                </span>
                              )}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectProduct(product)}
                            className="inline-flex h-10 items-center rounded-md border border-[#182B49] bg-white px-3.5 text-xs font-semibold text-[#182B49] transition-colors hover:bg-[#182B49] hover:text-white"
                          >
                            Chọn dung tích &amp; men
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
