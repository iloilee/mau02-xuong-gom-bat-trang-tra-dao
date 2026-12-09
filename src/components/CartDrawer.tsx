import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CartItem, CheckoutReceipt } from '../types/store';
import {
  FREE_GIFT_BOX_SHIPPING_THRESHOLD,
  calculateCartTotals,
  formatVnd,
  generateOrderCode,
  validateVietnamesePhone,
} from '../utils/storeLogic';
import { SafeImage } from './SafeImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, nextQty: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'form' | 'receipt'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState<CheckoutReceipt | null>(null);

  const totals = calculateCartTotals(items);
  const progressPercent = Math.min(
    100,
    Math.round((totals.subtotal / FREE_GIFT_BOX_SHIPPING_THRESHOLD) * 100),
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open && checkoutStep === 'receipt') {
      setCheckoutStep('cart');
      setReceipt(null);
    }
  }, [open, checkoutStep]);

  if (!open) return null;

  const handleCheckoutSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError('Vui lòng nhập họ tên người nhận.');
      return;
    }
    if (!validateVietnamesePhone(customerPhone)) {
      setFormError('Số điện thoại nhận hàng chưa đúng định dạng Việt Nam.');
      return;
    }
    if (address.trim().length < 6) {
      setFormError('Vui lòng nhập địa chỉ giao hàng chi tiết.');
      return;
    }

    setFormError('');
    setReceipt({
      orderCode: generateOrderCode('TL'),
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      address: address.trim(),
      totalAmount: totals.grandTotal,
      itemCount: totals.itemCount,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
    });
    onClearCart();
    setCheckoutStep('receipt');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#101E36]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ trà cụ Tĩnh Lạc"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#182B49]/12 px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4 text-[#182B49]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#142238]">
              Giỏ Trà Cụ ({totals.itemCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng giỏ trà cụ"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#182B49]/15 text-[#182B49] hover:bg-[#F5F7F6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {checkoutStep === 'receipt' && receipt ? (
            <div className="space-y-4 py-4">
              <div className="flex items-center gap-2.5 text-[#2F6B5E]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                  Đặt Hàng Thành Công
                </span>
              </div>
              <h3 className="font-display text-3xl font-semibold text-[#142238]">
                Đơn hàng #{receipt.orderCode}
              </h3>
              <p className="text-sm leading-relaxed text-[#526175]">
                Xưởng Tĩnh Lạc đã ghi nhận đơn đặt {receipt.itemCount} bộ trà cụ của{' '}
                <strong className="text-[#142238]">{receipt.customerName}</strong>. Chúng tôi sẽ gọi
                xác nhận qua số <strong className="text-[#142238]">{receipt.customerPhone}</strong>{' '}
                trước khi đóng thùng chống sốc.
              </p>
              <div className="rounded-md border border-[#182B49]/12 bg-[#F5F7F6] p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#526175]">Tổng thanh toán</span>
                  <span className="font-semibold tabular-nums text-[#182B49]">
                    {formatVnd(receipt.totalAmount)}
                  </span>
                </div>
                <div className="mt-2 text-xs text-[#617185]">Địa chỉ: {receipt.address}</div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="h-11 w-full rounded-md bg-[#182B49] text-sm font-semibold text-white hover:bg-[#101E36]"
              >
                Tiếp tục thưởng lãm trà cụ
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <p className="font-display text-2xl font-semibold text-[#142238]">
                Giỏ trà cụ đang trống
              </p>
              <p className="mt-2 max-w-xs text-sm text-[#526175]">
                Khám phá bộ ấm chén Men Lam, Men Rạn bọc đồng hoặc ấm Tử Sa thủ công từ lò Bát Tràng.
              </p>
              <a
                href="#tra-cu"
                onClick={onClose}
                className="mt-5 inline-flex h-10 items-center rounded-md bg-[#182B49] px-5 text-sm font-medium text-white hover:bg-[#101E36]"
              >
                Xem tuyển tập trà cụ
              </a>
            </div>
          ) : checkoutStep === 'form' ? (
            <form id="tea-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              <button
                type="button"
                onClick={() => setCheckoutStep('cart')}
                className="text-xs font-medium text-[#526175] underline underline-offset-4 hover:text-[#182B49]"
              >
                ← Quay lại kiểm tra sản phẩm
              </button>

              <h3 className="font-display text-2xl font-semibold text-[#142238]">
                Thông Tin Giao Hàng Bảo Hiểm Vỡ
              </h3>

              <div>
                <label htmlFor="checkout-name" className="mb-1 block text-xs font-semibold text-[#142238]">
                  Họ tên người nhận
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Trần Hoàng Nam"
                  className="h-10 w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6] px-3 text-sm focus:border-[#182B49] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-phone" className="mb-1 block text-xs font-semibold text-[#142238]">
                  Số điện thoại
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="0912 345 678"
                  className="h-10 w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6] px-3 text-sm focus:border-[#182B49] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="checkout-address" className="mb-1 block text-xs font-semibold text-[#142238]">
                  Địa chỉ nhận hàng
                </label>
                <textarea
                  id="checkout-address"
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/xã, tỉnh/thành phố..."
                  className="w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6] p-3 text-sm focus:border-[#182B49] focus:bg-white focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs font-medium text-[#A63429]">
                  {formError}
                </p>
              )}
            </form>
          ) : (
            <div className="space-y-5">
              {/* Free Gift Box & Insured Shipping Bar */}
              <div className="rounded-md border border-[#182B49]/12 bg-[#F5F7F6] p-3.5 text-xs">
                {totals.freeGiftShippingRemaining === 0 ? (
                  <p className="font-medium text-[#2F6B5E]">
                    Đơn hàng đã đạt miễn phí vận chuyển bảo hiểm vỡ &amp; hộp quà gỗ thông lót lụa.
                  </p>
                ) : (
                  <p className="text-[#425268]">
                    Thêm{' '}
                    <strong className="tabular-nums text-[#182B49]">
                      {formatVnd(totals.freeGiftShippingRemaining)}
                    </strong>{' '}
                    để nhận miễn phí vận chuyển bảo hiểm vỡ toàn quốc.
                  </p>
                )}
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#182B49]/12">
                  <div
                    className="h-full bg-[#2F6B5E] transition-all"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Cart Items */}
              <ul className="divide-y divide-[#182B49]/10">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-3.5 py-4 first:pt-0">
                    <SafeImage
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-20 shrink-0 rounded-md border border-[#182B49]/10 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="text-sm font-semibold leading-snug text-[#142238]">
                          {item.name}
                        </h3>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Xóa ${item.name}`}
                          className="text-[#7D8B9E] hover:text-[#A63429]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-xs text-[#617185]">
                        {item.capacityLabel} · {item.glazeName}
                      </p>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center rounded border border-[#182B49]/18">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                            aria-label="Giảm số lượng sản phẩm"
                            className="flex h-7 w-7 items-center justify-center text-[#182B49] hover:bg-[#F5F7F6]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                            aria-label="Tăng số lượng sản phẩm"
                            className="flex h-7 w-7 items-center justify-center text-[#182B49] hover:bg-[#F5F7F6]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-semibold tabular-nums text-[#182B49]">
                          {formatVnd(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer Totals & Action */}
        {items.length > 0 && checkoutStep !== 'receipt' && (
          <div className="shrink-0 space-y-3 border-t border-[#182B49]/12 bg-[#F5F7F6] px-5 py-4">
            <div className="space-y-1.5 text-xs text-[#526175]">
              <div className="flex justify-between">
                <span>Tạm tính</span>
                <span className="tabular-nums font-medium text-[#142238]">
                  {formatVnd(totals.subtotal)}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Vận chuyển chống sốc bảo hiểm vỡ</span>
                <span className="tabular-nums font-medium text-[#2F6B5E]">
                  {totals.shippingFee === 0 ? 'Miễn phí' : formatVnd(totals.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#182B49]/10 pt-2 text-sm font-semibold text-[#182B49]">
                <span>Tổng cộng</span>
                <span className="tabular-nums">{formatVnd(totals.grandTotal)}</span>
              </div>
            </div>

            {checkoutStep === 'cart' ? (
              <button
                type="button"
                onClick={() => setCheckoutStep('form')}
                className="h-11 w-full rounded-md bg-[#182B49] text-sm font-semibold text-white transition-colors hover:bg-[#101E36]"
              >
                Tiến hành đặt hàng
              </button>
            ) : (
              <button
                type="submit"
                form="tea-checkout-form"
                className="h-11 w-full rounded-md bg-[#182B49] text-sm font-semibold text-white transition-colors hover:bg-[#101E36]"
              >
                Xác nhận đặt đơn · {formatVnd(totals.grandTotal)}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
