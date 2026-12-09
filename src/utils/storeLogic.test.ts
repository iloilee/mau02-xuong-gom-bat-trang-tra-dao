import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { CERAMIC_PRODUCTS } from '../data/catalog.ts';
import {
  FREE_GIFT_BOX_SHIPPING_THRESHOLD,
  STANDARD_CERAMIC_SHIPPING_FEE,
  calculateCartTotals,
  calculateCeramicPrice,
  filterCeramics,
  formatVnd,
  generateOrderCode,
  recommendTeaSet,
  validateCustomOrderForm,
  validateVietnamesePhone,
} from './storeLogic.ts';

describe('Tĩnh Lạc ceramic pricing & formatting', () => {
  it('formats Vietnamese Dong amounts with dot separators', () => {
    assert.equal(formatVnd(2_850_000), '2.850.000₫');
    assert.equal(formatVnd(0), '0₫');
    assert.equal(formatVnd(-500), '0₫');
  });

  it('computes capacity multiplier, glaze surcharge, and discount accurately', () => {
    const res = calculateCeramicPrice(2_850_000, 1.0, 350_000, 10);
    assert.equal(res.originalPrice, 3_200_000);
    assert.equal(res.finalPrice, 2_880_000);
    assert.equal(res.savings, 320_000);
  });

  it('clamps excessive discounts safely to 50%', () => {
    const res = calculateCeramicPrice(2_000_000, 1.0, 0, 90);
    assert.equal(res.finalPrice, 1_000_000);
    assert.equal(res.savings, 1_000_000);
  });
});

describe('Catalog filtering and sorting', () => {
  it('filters by ceramic category and search keyword', () => {
    const menLam = filterCeramics(CERAMIC_PRODUCTS, {
      category: 'men-lam',
      query: '',
      sortBy: 'featured',
    });
    assert.ok(menLam.length >= 2);
    assert.ok(menLam.every((p) => p.category === 'men-lam'));

    const searchResult = filterCeramics(CERAMIC_PRODUCTS, {
      category: 'all',
      query: 'Tây Thi',
      sortBy: 'featured',
    });
    assert.equal(searchResult.length, 1);
    assert.equal(searchResult[0].code, 'TL-003');
  });

  it('sorts products ascending and descending by final price', () => {
    const asc = filterCeramics(CERAMIC_PRODUCTS, {
      category: 'all',
      query: '',
      sortBy: 'price-asc',
    });
    const desc = filterCeramics(CERAMIC_PRODUCTS, {
      category: 'all',
      query: '',
      sortBy: 'price-desc',
    });
    const ascFirst = calculateCeramicPrice(asc[0].basePrice, 1, 0, asc[0].discountPercent).finalPrice;
    const ascLast = calculateCeramicPrice(
      asc[asc.length - 1].basePrice,
      1,
      0,
      asc[asc.length - 1].discountPercent,
    ).finalPrice;
    const descFirst = calculateCeramicPrice(desc[0].basePrice, 1, 0, desc[0].discountPercent).finalPrice;

    assert.ok(ascFirst <= ascLast);
    assert.equal(descFirst, ascLast);
  });
});

describe('Tea basket totals & shipping threshold', () => {
  it('applies standard ceramic shipping below threshold and free shipping at/above threshold', () => {
    const empty = calculateCartTotals([]);
    assert.equal(empty.grandTotal, 0);
    assert.equal(empty.freeGiftShippingRemaining, FREE_GIFT_BOX_SHIPPING_THRESHOLD);

    const below = calculateCartTotals([
      {
        key: 'a',
        productId: 'tl-tusa-tay-thi',
        code: 'TL-003',
        name: 'Ấm Tử Sa',
        image: '',
        capacityId: 'cap-150',
        capacityLabel: '150ml',
        glazeId: 'glaze-tusa-nau',
        glazeName: 'Đất mộc',
        unitPrice: 1_500_000,
        quantity: 1,
      },
    ]);
    assert.equal(below.shippingFee, STANDARD_CERAMIC_SHIPPING_FEE);
    assert.equal(below.freeGiftShippingRemaining, 500_000);
    assert.equal(below.grandTotal, 1_500_000 + STANDARD_CERAMIC_SHIPPING_FEE);

    const free = calculateCartTotals([
      {
        key: 'b',
        productId: 'tl-menlam-ho-sen',
        code: 'TL-001',
        name: 'Bộ Trà Men Lam',
        image: '',
        capacityId: 'cap-260',
        capacityLabel: '260ml',
        glazeId: 'glaze-lam-co',
        glazeName: 'Men Lam Cổ',
        unitPrice: 2_560_000,
        quantity: 2,
      },
    ]);
    assert.equal(free.itemCount, 2);
    assert.equal(free.shippingFee, 0);
    assert.equal(free.freeGiftShippingRemaining, 0);
    assert.equal(free.grandTotal, 5_120_000);
  });
});

describe('Interactive Tea & Ceramic Pairing Engine', () => {
  it('recommends Tử Sa for Shan Tuyết and Men Lam for Tân Cương with matching capacity', () => {
    const shanDocAm = recommendTeaSet('shan-tuyet', 'doc-am');
    assert.equal(shanDocAm.idealCapacityMl, '140 – 180 ml');
    assert.ok(shanDocAm.recommendedProductIds.includes('tl-tusa-tay-thi'));

    const tanCuongQuanAm = recommendTeaSet('tan-cuong', 'quan-am');
    assert.equal(tanCuongQuanAm.idealCapacityMl, '360 – 450 ml');
    assert.ok(tanCuongQuanAm.recommendedProductIds.includes('tl-menlam-ho-sen'));
  });
});

describe('Vietnamese phone & bespoke order validation', () => {
  it('validates Vietnamese phone formats properly', () => {
    assert.equal(validateVietnamesePhone('0912 345 678'), true);
    assert.equal(validateVietnamesePhone('+84987654321'), true);
    assert.equal(validateVietnamesePhone('01234'), false);
    assert.equal(validateVietnamesePhone('abc'), false);
  });

  it('catches empty required fields and accepts valid bespoke submissions', () => {
    const invalid = validateCustomOrderForm({
      fullName: '',
      phone: '123',
      purpose: 'qua-tang-doanh-nghiep',
      quantityTier: '',
      note: '',
    });
    assert.equal(invalid.valid, false);
    assert.ok(invalid.errors.fullName);
    assert.ok(invalid.errors.phone);
    assert.ok(invalid.errors.quantityTier);

    const valid = validateCustomOrderForm({
      fullName: 'Nguyễn Minh Quân',
      phone: '0904 888 268',
      purpose: 'qua-tang-doanh-nghiep',
      quantityTier: '50 – 100 bộ',
      note: 'Khắc triện công ty dưới đáy ấm và hộp gỗ lót lụa',
    });
    assert.equal(valid.valid, true);
    assert.deepEqual(valid.errors, {});
    assert.match(generateOrderCode('CT', 123456), /^CT-\d{5}$/);
  });
});
