import type {
  CartItem,
  CeramicCategory,
  CeramicProduct,
  CeramicSortBy,
  CustomOrderInput,
  CustomOrderValidation,
  ServingStyle,
  TeaPairingRecommendation,
  TeaType,
} from '../types/store';

export const FREE_GIFT_BOX_SHIPPING_THRESHOLD = 2_000_000;
export const STANDARD_CERAMIC_SHIPPING_FEE = 65_000;

export function formatVnd(amount: number): string {
  const safeAmount = Math.max(0, Math.round(amount));
  const formatted = safeAmount
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${formatted}₫`;
}

export function calculateCeramicPrice(
  basePrice: number,
  capacityMultiplier: number,
  glazeSurcharge: number,
  discountPercent = 0,
): { originalPrice: number; finalPrice: number; savings: number } {
  const rawPrice = Math.round((basePrice * capacityMultiplier + glazeSurcharge) / 10_000) * 10_000;
  const clampedDiscount = Math.min(Math.max(discountPercent, 0), 50);
  const discounted =
    clampedDiscount > 0
      ? Math.round((rawPrice * (100 - clampedDiscount)) / 100 / 10_000) * 10_000
      : rawPrice;

  return {
    originalPrice: rawPrice,
    finalPrice: discounted,
    savings: Math.max(0, rawPrice - discounted),
  };
}

export interface CeramicFilterOptions {
  category: CeramicCategory;
  query: string;
  sortBy: CeramicSortBy;
}

export function filterCeramics(
  products: CeramicProduct[],
  options: CeramicFilterOptions,
): CeramicProduct[] {
  const normalizedQuery = options.query.trim().toLowerCase();

  const filtered = products.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const haystack = [
      item.name,
      item.code,
      item.categoryLabel,
      item.glazeFamily,
      item.shortDesc,
      item.artisanNote,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const sorted = [...filtered];
  switch (options.sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => {
        const priceA = calculateCeramicPrice(a.basePrice, 1, 0, a.discountPercent).finalPrice;
        const priceB = calculateCeramicPrice(b.basePrice, 1, 0, b.discountPercent).finalPrice;
        return priceA - priceB;
      });
      break;
    case 'price-desc':
      sorted.sort((a, b) => {
        const priceA = calculateCeramicPrice(a.basePrice, 1, 0, a.discountPercent).finalPrice;
        const priceB = calculateCeramicPrice(b.basePrice, 1, 0, b.discountPercent).finalPrice;
        return priceB - priceA;
      });
      break;
    case 'rating':
      sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured) || b.reviewCount - a.reviewCount);
      break;
  }

  return sorted;
}

export function calculateCartTotals(items: CartItem[]): {
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  freeGiftShippingRemaining: number;
  grandTotal: number;
} {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotal: 0,
      shippingFee: 0,
      freeGiftShippingRemaining: FREE_GIFT_BOX_SHIPPING_THRESHOLD,
      grandTotal: 0,
    };
  }

  const qualifiesFree = subtotal >= FREE_GIFT_BOX_SHIPPING_THRESHOLD;
  const shippingFee = qualifiesFree ? 0 : STANDARD_CERAMIC_SHIPPING_FEE;
  const freeGiftShippingRemaining = qualifiesFree
    ? 0
    : FREE_GIFT_BOX_SHIPPING_THRESHOLD - subtotal;

  return {
    itemCount,
    subtotal,
    shippingFee,
    freeGiftShippingRemaining,
    grandTotal: subtotal + shippingFee,
  };
}

const SERVING_SPECS: Record<
  ServingStyle,
  { label: string; capacityMl: string }
> = {
  'doc-am': { label: 'Độc ẩm (1–2 người)', capacityMl: '140 – 180 ml' },
  'doi-am': { label: 'Đối ẩm (3–4 người)', capacityMl: '220 – 280 ml' },
  'quan-am': { label: 'Quần ẩm (6–8 người)', capacityMl: '360 – 450 ml' },
};

export function recommendTeaSet(
  teaType: TeaType,
  servingStyle: ServingStyle,
): TeaPairingRecommendation {
  const serving = SERVING_SPECS[servingStyle];

  switch (teaType) {
    case 'shan-tuyet':
      return {
        teaName: 'Trà Shan Tuyết Cổ Thụ',
        servingLabel: serving.label,
        idealCapacityMl: serving.capacityMl,
        waterTempC: '90 – 95°C',
        steepingTime: '25 – 40 giây / tuần trà',
        glazeTitle: 'Ấm Tử Sa Đất Sông Hồng Không Tráng Men',
        rationale:
          'Cấu trúc vi khoáng xốp của đất phù sa nung mộc giữ nhiệt sâu cho búp trà cổ thụ Tây Bắc, làm dịu vị chát đầu và lưu hậu ngọt mật ong kéo dài qua nhiều nước.',
        recommendedCategories: ['tu-sa', 'men-ran'],
        recommendedProductIds: ['tl-tusa-tay-thi', 'tl-menran-co-dien', 'tl-menlam-ho-sen'],
      };
    case 'tan-cuong':
      return {
        teaName: 'Trà Tân Cương Thái Nguyên',
        servingLabel: serving.label,
        idealCapacityMl: serving.capacityMl,
        waterTempC: '80 – 85°C',
        steepingTime: '15 – 25 giây / tuần trà',
        glazeTitle: 'Ấm Chén Men Lam Cổ Sứ Thấu Quang',
        rationale:
          'Thành sứ mỏng mịn tráng men lam trắng xanh không hút hương cốm non đặc trưng của trà móc câu, đồng thời tôn trọn sắc nước vàng xanh trong vắt trong lòng chén.',
        recommendedCategories: ['men-lam', 'tu-sa'],
        recommendedProductIds: ['tl-menlam-ho-sen', 'tl-menlam-truc-lam', 'tl-tusa-tay-thi'],
      };
    case 'tra-sen':
      return {
        teaName: 'Trà Sen Tây Hồ Ướp Gạo',
        servingLabel: serving.label,
        idealCapacityMl: serving.capacityMl,
        waterTempC: '82 – 88°C',
        steepingTime: '20 – 30 giây / tuần trà',
        glazeTitle: 'Sứ Men Lam Vẽ Sen Hoặc Men Ngọc Celadon',
        rationale:
          'Hương sen thanh tao rất dễ bị biến tính nếu pha bằng ấm dày giữ nhiệt quá lâu. Sứ tráng men mịn giúp tỏa hương sen tinh khiết ngay khi rót và mở nắp ấm.',
        recommendedCategories: ['men-lam', 'doc-binh'],
        recommendedProductIds: ['tl-menlam-ho-sen', 'tl-celadon-lien-hoa', 'tl-menlam-truc-lam'],
      };
    case 'o-long':
    default:
      return {
        teaName: 'Trà Ô Long Cao Sơn',
        servingLabel: serving.label,
        idealCapacityMl: serving.capacityMl,
        waterTempC: '92 – 96°C',
        steepingTime: '30 – 45 giây / tuần trà',
        glazeTitle: 'Trà Cụ Men Rạn Cổ Bọc Đồng Hoặc Tử Sa',
        rationale:
          'Viên trà Ô Long cuộn chặt cần nhiệt độ ổn định và khoảng trống tròn đều để lá nở trọn vẹn. Thành ấm dày men rạn giữ ấm lâu, làm bật hương hoa lan và vị béo ngậy.',
        recommendedCategories: ['men-ran', 'tu-sa'],
        recommendedProductIds: ['tl-menran-co-dien', 'tl-tusa-tay-thi', 'tl-menran-thuong-tra'],
      };
  }
}

export function validateVietnamesePhone(phone: string): boolean {
  const digits = phone.replace(/[\s.-]/g, '');
  return /^(0|\+84)(3|5|7|8|9)\d{8}$/.test(digits);
}

export function validateCustomOrderForm(input: CustomOrderInput): CustomOrderValidation {
  const errors: Partial<Record<keyof CustomOrderInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ tên người liên hệ (tối thiểu 2 ký tự).';
  }

  if (!input.phone.trim()) {
    errors.phone = 'Vui lòng nhập số điện thoại nhận tư vấn.';
  } else if (!validateVietnamesePhone(input.phone)) {
    errors.phone = 'Số điện thoại Việt Nam chưa hợp lệ (ví dụ: 0912 345 678).';
  }

  if (!input.quantityTier.trim()) {
    errors.quantityTier = 'Vui lòng chọn quy mô số lượng dự kiến.';
  }

  if (input.note.trim().length > 400) {
    errors.note = 'Ghi chú tối đa 400 ký tự.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateOrderCode(prefix: 'TL' | 'CT' = 'TL', seed = Date.now()): string {
  const suffix = String(Math.abs(seed) % 100000).padStart(5, '0');
  return `${prefix}-${suffix}`;
}
