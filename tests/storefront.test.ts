import { describe, expect, it } from 'vitest';
import { PRODUCTS, getProductById } from '@/data';
import { cartReducer, initialCartState } from '@/context/cartReducer';
import { calculateCartTotals, validatePromoCode } from '@/utils/pricing';
import {
  buildCartItemKey,
  getDefaultSelection,
  resolveVariant,
} from '@/utils/variants';
import {
  detectCardBrand,
  formatCardNumber,
  formatExpiry,
  isValidLuhn,
  validateContactStep,
  validatePaymentStep,
} from '@/utils/validation';
import type { CartItem } from '@/types/cart';

const makeCartItem = (overrides: Partial<CartItem> = {}): CartItem => ({
  key: 'koro-yirgacheffe::raw-linen::whole-bean::250g::one-time::none',
  productId: 'koro-yirgacheffe',
  slug: 'yirgacheffe-gedeb-lot-04',
  name: 'Yirgacheffe Gedeb · Lot 04',
  subtitle: 'Washed Heirloom',
  image: '/images/coffee-ethiopia.jpg',
  sku: 'KRO-ETH04-250G-RA-WH',
  colorId: 'raw-linen',
  colorLabel: 'Raw Linen Pouch',
  colorHex: '#E6DDD0',
  sizeId: 'whole-bean',
  sizeLabel: 'Whole Bean',
  weightId: '250g',
  weightLabel: '250 g',
  weightGrams: 250,
  purchaseType: 'one-time',
  baseUnitPrice: 24,
  unitPrice: 24,
  quantity: 1,
  ...overrides,
});

describe('variant resolution & sku builder', () => {
  it('resolves default variants and computes unit price per 100g', () => {
    const coffee = getProductById('koro-yirgacheffe')!;
    const resolved = resolveVariant(coffee, getDefaultSelection(coffee));

    expect(resolved.unitPrice).toBe(24);
    expect(resolved.pricePer100g).toBe(9.6);
    expect(resolved.stock).toBe('in-stock');
    expect(resolved.sku).toContain('KRO-ETH04-250G');
  });

  it('adds price deltas for upgraded color, size, and weight', () => {
    const kettle = getProductById('koro-gooseneck-kettle')!;
    const resolved = resolveVariant(kettle, {
      colorId: 'fired-terracotta', // +15
      sizeId: '900ml', // +24
      weightId: 'pro-1480g', // +38
    });

    expect(resolved.unitPrice).toBe(165 + 15 + 24 + 38);
    expect(resolved.sku).toBe('KRO-KTL01-PRO1-FI-90');
  });

  it('marks variant sold out if any selected attribute is sold out', () => {
    const kenya = getProductById('koro-kenya-nyeri')!;
    const resolved = resolveVariant(kenya, {
      colorId: 'terracotta-sand',
      sizeId: 'pour-over',
      weightId: '1000g',
    });

    expect(resolved.stock).toBe('sold-out');
  });

  it('produces unique cart keys for distinct variants of the same product', () => {
    const k1 = buildCartItemKey('p1', 'black', 'pour-over', '250g', 'one-time');
    const k2 = buildCartItemKey('p1', 'white', 'pour-over', '250g', 'one-time');
    const k3 = buildCartItemKey('p1', 'black', 'espresso', '250g', 'one-time');
    const k4 = buildCartItemKey('p1', 'black', 'pour-over', '250g', 'subscription', 'every-4-weeks');

    expect(new Set([k1, k2, k3, k4]).size).toBe(4);
  });

  it('ensures every catalog product defines color, size, and weight options', () => {
    for (const product of PRODUCTS) {
      expect(product.colors.length).toBeGreaterThanOrEqual(2);
      expect(product.sizes.length).toBeGreaterThanOrEqual(2);
      expect(product.weights.length).toBeGreaterThanOrEqual(2);
    }
  });
});

describe('cart reducer state management', () => {
  it('merges duplicate variant keys by incrementing quantity', () => {
    const item = makeCartItem({ quantity: 2 });
    const s1 = cartReducer(initialCartState, { type: 'ADD_ITEM', item });
    const s2 = cartReducer(s1, { type: 'ADD_ITEM', item: { ...item, quantity: 3 } });

    expect(s2.items).toHaveLength(1);
    expect(s2.items[0].quantity).toBe(5);
  });

  it('keeps distinct variants as separate line items', () => {
    const a = makeCartItem({ key: 'a', weightId: '250g' });
    const b = makeCartItem({ key: 'b', weightId: '500g', unitPrice: 43 });
    const s1 = cartReducer(initialCartState, { type: 'ADD_ITEM', item: a });
    const s2 = cartReducer(s1, { type: 'ADD_ITEM', item: b });

    expect(s2.items).toHaveLength(2);
  });

  it('removes line item when quantity updates to 0 and supports restore', () => {
    const item = makeCartItem();
    const s1 = cartReducer(initialCartState, { type: 'ADD_ITEM', item });
    const s2 = cartReducer(s1, { type: 'UPDATE_QUANTITY', key: item.key, quantity: 0 });
    expect(s2.items).toHaveLength(0);

    const s3 = cartReducer(s2, { type: 'RESTORE_ITEM', item, index: 0 });
    expect(s3.items).toHaveLength(1);
  });
});

describe('pricing, promos, and shipping calculation', () => {
  it('charges standard shipping below $75 and unlocks free shipping at $75+', () => {
    const low = calculateCartTotals([makeCartItem({ unitPrice: 24, quantity: 2 })]);
    expect(low.qualifiesForFreeShipping).toBe(false);
    expect(low.shippingCost).toBe(7);
    expect(low.amountToFreeShipping).toBe(27);

    const high = calculateCartTotals([makeCartItem({ unitPrice: 40, quantity: 2 })]);
    expect(high.qualifiesForFreeShipping).toBe(true);
    expect(high.shippingCost).toBe(0);
    expect(high.freeShippingProgress).toBe(100);
  });

  it('validates and applies percent, fixed, and free-shipping promos', () => {
    expect(validatePromoCode('badcode', 50).error).toBeDefined();
    expect(validatePromoCode('BUNDLE10', 80).error).toBeDefined();

    const roast15 = validatePromoCode('roast15', 100).promo!;
    const totals = calculateCartTotals([makeCartItem({ unitPrice: 100, quantity: 1 })], roast15);
    expect(totals.promoDiscount).toBe(15);
    expect(totals.tax).toBe(6.8); // 8% of 85
    expect(totals.grandTotal).toBe(91.8);
  });

  it('tracks subscription savings separately from promo discounts', () => {
    const subItem = makeCartItem({ baseUnitPrice: 24, unitPrice: 20.4, quantity: 2, purchaseType: 'subscription' });
    const totals = calculateCartTotals([subItem]);
    expect(totals.subscriptionSavings).toBe(7.2);
  });
});

describe('checkout validation & formatting', () => {
  it('detects card brand, formats number/expiry, and checks Luhn', () => {
    expect(detectCardBrand('4242 4242')).toBe('Visa');
    expect(detectCardBrand('5100 1234')).toBe('Mastercard');
    expect(formatCardNumber('4242424242424242')).toBe('4242 4242 4242 4242');
    expect(formatExpiry('0829')).toBe('08/29');
    expect(isValidLuhn('4242 4242 4242 4242')).toBe(true);
    expect(isValidLuhn('4242 4242 4242 4241')).toBe(false);
  });

  it('validates contact step fields', () => {
    const invalid = validateContactStep({
      email: 'not-an-email',
      newsletterOptIn: true,
      firstName: 'A',
      lastName: '',
      address: '12',
      apartment: '',
      city: '',
      region: '',
      postalCode: '1',
      country: 'United States',
      phone: '123',
    });
    expect(Object.keys(invalid)).toEqual(
      expect.arrayContaining(['email', 'firstName', 'lastName', 'address', 'city', 'region', 'postalCode', 'phone']),
    );
  });

  it('validates card payment details and skips card checks for wallet mode', () => {
    const cardErrors = validatePaymentStep({
      method: 'card',
      cardName: 'Kenji Sato',
      cardNumber: '4242 4242 4242 4242',
      expiry: '08/29',
      cvc: '424',
      billingSameAsShipping: true,
      billingAddress: '',
      billingCity: '',
      billingPostalCode: '',
    });
    expect(Object.keys(cardErrors)).toHaveLength(0);

    const walletErrors = validatePaymentStep({
      method: 'express-wallet',
      cardName: '',
      cardNumber: '',
      expiry: '',
      cvc: '',
      billingSameAsShipping: true,
      billingAddress: '',
      billingCity: '',
      billingPostalCode: '',
    });
    expect(Object.keys(walletErrors)).toHaveLength(0);
  });
});
