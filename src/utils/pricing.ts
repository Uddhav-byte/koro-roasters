import { PROMO_CODES, SHIPPING_OPTIONS, STORE_CONFIG } from '@/data/store';
import type { CartItem, CartTotals, PromoCode, ShippingOption } from '@/types/cart';

export const findPromoCode = (rawInput: string): PromoCode | undefined => {
  const normalized = rawInput.trim().toUpperCase();
  if (!normalized) return undefined;
  return PROMO_CODES.find((promo) => promo.code === normalized);
};

export const validatePromoCode = (
  rawInput: string,
  subtotal: number,
): { promo?: PromoCode; error?: string } => {
  const normalized = rawInput.trim().toUpperCase();
  if (!normalized) {
    return { error: 'Enter a promo code to apply.' };
  }
  const promo = findPromoCode(normalized);
  if (!promo) {
    return { error: `Code "${normalized}" was not recognized. Try ROAST15 or FREESHIP.` };
  }
  if (promo.minSubtotal && subtotal < promo.minSubtotal) {
    return {
      error: `${promo.code} requires a subtotal of at least $${promo.minSubtotal.toFixed(0)}.`,
    };
  }
  return { promo };
};

export const getShippingOption = (id: ShippingOption['id']): ShippingOption =>
  SHIPPING_OPTIONS.find((opt) => opt.id === id) ?? SHIPPING_OPTIONS[0];

export const calculateCartTotals = (
  items: CartItem[],
  appliedPromo?: PromoCode | null,
  shippingMethodId: ShippingOption['id'] = 'standard',
): CartTotals => {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = Number(
    items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0).toFixed(2),
  );
  const subscriptionSavings = Number(
    items
      .reduce(
        (sum, item) => sum + Math.max(0, item.baseUnitPrice - item.unitPrice) * item.quantity,
        0,
      )
      .toFixed(2),
  );

  let promoDiscount = 0;
  let freeShippingFromPromo = false;

  if (appliedPromo && subtotal > 0) {
    if (appliedPromo.type === 'percent') {
      promoDiscount = Number((subtotal * appliedPromo.value).toFixed(2));
    } else if (appliedPromo.type === 'fixed') {
      if (!appliedPromo.minSubtotal || subtotal >= appliedPromo.minSubtotal) {
        promoDiscount = Math.min(subtotal, appliedPromo.value);
      }
    } else if (appliedPromo.type === 'free-shipping') {
      freeShippingFromPromo = true;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - promoDiscount);
  const threshold = STORE_CONFIG.freeShippingThreshold;
  const amountToFreeShipping = Math.max(0, Number((threshold - subtotal).toFixed(2)));
  const freeShippingProgress = Math.min(100, Math.round((subtotal / threshold) * 100));
  const qualifiesForFreeShipping = subtotal >= threshold || freeShippingFromPromo;

  const shippingOption = getShippingOption(shippingMethodId);
  let shippingCost = 0;
  if (items.length > 0) {
    if (shippingOption.id === 'standard' && qualifiesForFreeShipping) {
      shippingCost = 0;
    } else if (freeShippingFromPromo && shippingOption.id === 'standard') {
      shippingCost = 0;
    } else {
      shippingCost = shippingOption.price;
    }
  }

  const tax = Number((discountedSubtotal * STORE_CONFIG.taxRate).toFixed(2));
  const grandTotal = Number((discountedSubtotal + shippingCost + tax).toFixed(2));

  return {
    itemCount,
    subtotal,
    subscriptionSavings,
    promoDiscount,
    shippingCost,
    tax,
    grandTotal,
    amountToFreeShipping,
    freeShippingProgress,
    qualifiesForFreeShipping,
  };
};
