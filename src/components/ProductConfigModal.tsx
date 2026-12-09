import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CeramicProduct } from '../types/store';
import { calculateCeramicPrice, formatVnd } from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface ProductConfigModalProps {
  product: CeramicProduct | null;
  onClose: () => void;
  onAddToCart: (payload: {
    product: CeramicProduct;
    capacityId: string;
    glazeId: string;
    quantity: number;
  }) => void;
}

export function ProductConfigModal({
  product,
  onClose,
  onAddToCart,
}: ProductConfigModalProps) {
  const [capacityId, setCapacityId] = useState('');
  const [glazeId, setGlazeId] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    setCapacityId((product.capacities[1] ?? product.capacities[0]).id);
    setGlazeId(product.glazes[0].id);
    setQuantity(1);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const selectedCapacity =
    product.capacities.find((c) => c.id === capacityId) ?? product.capacities[0];
  const selectedGlaze =
    product.glazes.find((g) => g.id === glazeId) ?? product.glazes[0];

  const pricing = calculateCeramicPrice(
    product.basePrice,
    selectedCapacity.priceMultiplier,
    selectedGlaze.surcharge,
    product.discountPercent,
  );

  const totalLinePrice = pricing.finalPrice * quantity;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#101E36]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-lg border border-[#182B49]/20 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#182B49]/12 px-5 py-4 sm:px-6">
          <div className="text-xs font-medium uppercase tracking-[0.16em] text-[#526175]">
            {product.code} · {product.categoryLabel} · {product.origin}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ tùy chọn"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#182B49]/15 text-[#182B49] hover:bg-[#F5F7F6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="grid flex-1 grid-cols-1 overflow-y-auto md:grid-cols-12">
          {/* Left Visual & Included Items */}
          <div className="border-b border-[#182B49]/10 bg-[#F5F7F6] p-5 md:col-span-5 md:border-b-0 md:border-r sm:p-6">
            <div className="aspect-[4/3] overflow-hidden rounded-md border border-[#182B49]/12 bg-white">
              <SafeImage
                src={product.image}
                alt={product.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 text-xs leading-relaxed text-[#425268]">
              <p className="font-semibold text-[#182B49]">Ghi chú nghệ nhân</p>
              <p className="mt-1">{product.artisanNote}</p>
            </div>

            <div className="mt-5 border-t border-[#182B49]/12 pt-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#526175]">
                Thành phần trong bộ
              </p>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#425268]">
                {product.includedItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2F6B5E]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Configuration Controls */}
          <div className="space-y-6 p-5 md:col-span-7 sm:p-6">
            <div>
              <h2
                id="config-modal-title"
                className="font-display text-2xl font-semibold leading-snug text-[#142238] sm:text-3xl"
              >
                {product.name}
              </h2>
              <div className="mt-2 flex items-baseline gap-2.5 tabular-nums">
                <span className="text-2xl font-semibold text-[#182B49]" data-testid="modal-unit-price">
                  {formatVnd(pricing.finalPrice)}
                </span>
                {pricing.savings > 0 && (
                  <>
                    <span className="text-sm text-[#8A97A8] line-through">
                      {formatVnd(pricing.originalPrice)}
                    </span>
                    <span className="text-xs font-semibold text-[#A63429]">
                      Tiết kiệm {formatVnd(pricing.savings)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Capacity Selector */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#526175]">
                1. Chọn dung tích / quy cách bộ
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2">
                {product.capacities.map((cap) => {
                  const active = cap.id === selectedCapacity.id;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => setCapacityId(cap.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#182B49] bg-[#182B49]/6 text-[#142238]'
                          : 'border-[#182B49]/15 bg-white text-[#425268] hover:border-[#182B49]/40'
                      }`}
                    >
                      <span>
                        <span className="block text-sm font-semibold text-[#142238]">
                          {cap.label}
                        </span>
                        <span className="block text-xs text-[#617185]">{cap.detail}</span>
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          active ? 'text-[#A63429]' : 'text-[#8A97A8]'
                        }`}
                      >
                        {active ? 'Đã chọn' : 'Chọn'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Glaze Selector */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#526175]">
                2. Chọn sắc men &amp; hoàn thiện ({selectedGlaze.firingTemp})
              </p>
              <div className="mt-2.5 grid grid-cols-1 gap-2">
                {product.glazes.map((glaze) => {
                  const active = glaze.id === selectedGlaze.id;
                  return (
                    <button
                      key={glaze.id}
                      type="button"
                      onClick={() => setGlazeId(glaze.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-between rounded-md border px-3.5 py-2.5 text-left transition-colors ${
                        active
                          ? 'border-[#182B49] bg-[#182B49]/6 text-[#142238]'
                          : 'border-[#182B49]/15 bg-white text-[#425268] hover:border-[#182B49]/40'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className="h-5 w-5 shrink-0 rounded-full border border-[#182B49]/25"
                          style={{ backgroundColor: glaze.swatchHex }}
                        />
                        <span className="text-sm font-medium text-[#142238]">{glaze.name}</span>
                      </span>
                      <span className="tabular-nums text-xs font-medium text-[#526175]">
                        {glaze.surcharge > 0 ? `+${formatVnd(glaze.surcharge)}` : 'Tiêu chuẩn'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Footer CTA — always visible without scrolling */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-4 border-t border-[#182B49]/12 bg-[#F5F7F6] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-[#526175]">Số lượng</span>
            <div className="inline-flex items-center rounded-md border border-[#182B49]/20 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Giảm số lượng"
                className="flex h-9 w-9 items-center justify-center text-[#182B49] hover:bg-[#F5F7F6]"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-semibold tabular-nums text-[#142238]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Tăng số lượng"
                className="flex h-9 w-9 items-center justify-center text-[#182B49] hover:bg-[#F5F7F6]"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart({
                product,
                capacityId: selectedCapacity.id,
                glazeId: selectedGlaze.id,
                quantity,
              });
              onClose();
            }}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#182B49] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#101E36] sm:flex-none"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>Thêm vào giỏ trà · {formatVnd(totalLinePrice)}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
