import { CheckCircle2, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type {
  CustomOrderInput,
  CustomOrderPurpose,
  CustomOrderReceipt,
} from '../types/store';
import { generateOrderCode, validateCustomOrderForm } from '../utils/storeLogic';

const PURPOSE_OPTIONS: Array<{ value: CustomOrderPurpose; label: string }> = [
  { value: 'qua-tang-doanh-nghiep', label: 'Quà tặng doanh nghiệp khắc triện / logo' },
  { value: 'phong-tra-resort', label: 'Setup trà cụ cho phòng trà, khách sạn & resort' },
  { value: 'bo-tra-doc-ban', label: 'Đặt bộ trà độc bản khắc tên gia chủ' },
];

const QUANTITY_TIERS = [
  '1 – 5 bộ (Sưu tầm cá nhân)',
  '10 – 30 bộ (Quà tặng VIP)',
  '50 – 100 bộ (Quà tặng doanh nghiệp)',
  'Trên 100 bộ (Dự án & khách sạn)',
];

const INITIAL_FORM: CustomOrderInput = {
  fullName: '',
  phone: '',
  purpose: 'qua-tang-doanh-nghiep',
  quantityTier: QUANTITY_TIERS[1],
  note: '',
};

export function ConsultationSection() {
  const [form, setForm] = useState<CustomOrderInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomOrderInput, string>>>({});
  const [receipt, setReceipt] = useState<CustomOrderReceipt | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const validation = validateCustomOrderForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setReceipt({
      ...form,
      referenceCode: generateOrderCode('CT'),
      submittedAt: new Date().toLocaleTimeString('vi-VN', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    });
  };

  return (
    <section
      id="dat-che-tac"
      className="scroll-mt-20 border-y border-[#182B49]/12 bg-[#E8EEEC] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#2F6B5E]">
              Chế Tác Riêng &amp; Quà Tặng Ngoại Giao
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-[#142238] sm:text-4xl">
              Đặt Làm Bộ Trà Khắc Triện Riêng Tại Lò Bát Tràng
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#425268]">
              Xưởng Tĩnh Lạc trực tiếp thiết kế dáng ấm, phối sắc men, khắc triện đáy ấm và đóng hộp
              gỗ thông lót lụa theo nhận diện của doanh nghiệp hoặc tên gia chủ.
            </p>

            <dl className="mt-8 divide-y divide-[#182B49]/12 border-y border-[#182B49]/12 text-sm">
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-[#526175]">Thời gian ra mẫu duyệt thực tế</dt>
                <dd className="font-semibold text-[#182B49]">05 – 07 ngày</dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-[#526175]">Đóng gói vận chuyển toàn quốc</dt>
                <dd className="font-semibold text-[#182B49]">Bảo hiểm vỡ 1 đổi 1</dd>
              </div>
              <div className="flex items-center justify-between py-3.5">
                <dt className="text-[#526175]">Hóa đơn VAT &amp; chứng thư xưởng</dt>
                <dd className="font-semibold text-[#182B49]">Đầy đủ cho doanh nghiệp</dd>
              </div>
            </dl>
          </div>

          {/* Right Elevated Pure White Form Card */}
          <div className="rounded-lg border border-[#182B49]/15 bg-white p-6 sm:p-8 lg:col-span-7">
            {receipt ? (
              <div className="py-4">
                <div className="flex items-center gap-3 text-[#2F6B5E]">
                  <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                    Đã Tiếp Nhận Yêu Cầu Chế Tác
                  </span>
                </div>
                <h3 className="mt-3 font-display text-3xl font-semibold text-[#142238]">
                  Cảm ơn {receipt.fullName} đã gửi yêu cầu
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526175]">
                  Nghệ nhân phụ trách đơn chế tác của Tĩnh Lạc sẽ liên hệ qua số{' '}
                  <strong className="text-[#142238]">{receipt.phone}</strong> trong vòng 2 giờ làm
                  việc để gửi bảng mẫu men và báo giá chi tiết.
                </p>

                <div className="mt-6 rounded-md border border-[#182B49]/12 bg-[#F5F7F6] p-4 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#182B49]/10 pb-2.5">
                    <span className="text-[#526175]">Mã hồ sơ chế tác</span>
                    <span className="font-semibold tabular-nums text-[#A63429]">
                      #{receipt.referenceCode}
                    </span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 text-xs text-[#425268] sm:grid-cols-2">
                    <div>
                      <span className="text-[#6B7A8F]">Nhu cầu: </span>
                      {PURPOSE_OPTIONS.find((p) => p.value === receipt.purpose)?.label}
                    </div>
                    <div>
                      <span className="text-[#6B7A8F]">Quy mô: </span>
                      {receipt.quantityTier}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setForm(INITIAL_FORM);
                  }}
                  className="mt-6 inline-flex h-10 items-center gap-2 rounded-md border border-[#182B49]/25 px-4 text-xs font-semibold text-[#182B49] hover:border-[#182B49]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Gửi thêm yêu cầu mới
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="border-b border-[#182B49]/10 pb-4">
                  <h3 className="font-display text-2xl font-semibold text-[#142238]">
                    Đăng Ký Nhận Báo Giá &amp; Gửi Mẫu Men
                  </h3>
                  <p className="mt-1 text-xs text-[#526175]">
                    Điền thông tin bên dưới để nhận catalogue gốm Bát Tràng và tư vấn khắc triện miễn phí.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="custom-fullname"
                      className="mb-1.5 block text-xs font-semibold text-[#142238]"
                    >
                      Họ và tên <span className="text-[#A63429]">*</span>
                    </label>
                    <input
                      id="custom-fullname"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="Nguyễn Minh Quân"
                      aria-invalid={Boolean(errors.fullName)}
                      className="h-11 w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6]/60 px-3.5 text-sm text-[#142238] placeholder:text-[#8A97A8] focus:border-[#182B49] focus:bg-white focus:outline-none"
                    />
                    {errors.fullName && (
                      <p role="alert" className="mt-1 text-xs text-[#A63429]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="custom-phone"
                      className="mb-1.5 block text-xs font-semibold text-[#142238]"
                    >
                      Số điện thoại / Zalo <span className="text-[#A63429]">*</span>
                    </label>
                    <input
                      id="custom-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="0912 345 678"
                      aria-invalid={Boolean(errors.phone)}
                      className="h-11 w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6]/60 px-3.5 text-sm text-[#142238] placeholder:text-[#8A97A8] focus:border-[#182B49] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p role="alert" className="mt-1 text-xs text-[#A63429]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="custom-purpose"
                      className="mb-1.5 block text-xs font-semibold text-[#142238]"
                    >
                      Nhu cầu chế tác
                    </label>
                    <select
                      id="custom-purpose"
                      value={form.purpose}
                      onChange={(e) =>
                        setForm((prev) => ({
                          ...prev,
                          purpose: e.target.value as CustomOrderPurpose,
                        }))
                      }
                      className="h-11 w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6]/60 px-3.5 text-sm text-[#142238] focus:border-[#182B49] focus:bg-white focus:outline-none"
                    >
                      {PURPOSE_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="custom-quantity"
                      className="mb-1.5 block text-xs font-semibold text-[#142238]"
                    >
                      Số lượng dự kiến
                    </label>
                    <select
                      id="custom-quantity"
                      value={form.quantityTier}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, quantityTier: e.target.value }))
                      }
                      className="h-11 w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6]/60 px-3.5 text-sm text-[#142238] focus:border-[#182B49] focus:bg-white focus:outline-none"
                    >
                      {QUANTITY_TIERS.map((tier) => (
                        <option key={tier} value={tier}>
                          {tier}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="custom-note"
                    className="mb-1.5 block text-xs font-semibold text-[#142238]"
                  >
                    Yêu cầu chi tiết (sắc men, khắc triện, thời gian nhận hàng)
                  </label>
                  <textarea
                    id="custom-note"
                    rows={3}
                    value={form.note}
                    onChange={(e) => setForm((prev) => ({ ...prev, note: e.target.value }))}
                    placeholder="Ví dụ: Cần 50 bộ Men Lam Liên Hoa đóng hộp gỗ thông khắc logo công ty trước ngày 20/12..."
                    className="w-full rounded-md border border-[#182B49]/20 bg-[#F5F7F6]/60 p-3.5 text-sm text-[#142238] placeholder:text-[#8A97A8] focus:border-[#182B49] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <span className="text-xs text-[#617185]">
                    Bảo mật thông tin · Tư vấn trực tiếp từ xưởng Bát Tràng
                  </span>
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center rounded-md bg-[#182B49] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#101E36]"
                  >
                    Gửi yêu cầu chế tác
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
