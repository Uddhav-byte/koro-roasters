import type { PromoCode, ShippingOption } from '@/types/cart';
import type { ProductCategory } from '@/types/product';

export const STORE_CONFIG = {
  brandName: 'KŌRO',
  brandFullName: 'Kōro Roasters',
  tagline: 'Small-Batch Single-Origin Coffee & Precision Brewing Instruments',
  freeShippingThreshold: 75,
  taxRate: 0.08,
  currency: 'USD',
  roastDays: 'Mon / Wed / Fri',
  roastLocations: 'Kyoto & Portland',
  supportEmail: 'concierge@kororoasters.example',
};

export const CATEGORY_TABS: { id: ProductCategory | 'all'; label: string; countLabel?: string }[] = [
  { id: 'all', label: 'All Releases' },
  { id: 'single-origin', label: 'Single Origin' },
  { id: 'hardware', label: 'Brew Hardware' },
  { id: 'ceramicware', label: 'Ceramicware' },
  { id: 'bundles', label: 'Tasting Sets' },
];

export const PROMO_CODES: PromoCode[] = [
  {
    code: 'ROAST15',
    description: '15% off your first small-batch order',
    type: 'percent',
    value: 0.15,
  },
  {
    code: 'BUNDLE10',
    description: '$10 off orders over $100',
    type: 'fixed',
    value: 10,
    minSubtotal: 100,
  },
  {
    code: 'FREESHIP',
    description: 'Complimentary ground shipping on any order',
    type: 'free-shipping',
    value: 0,
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'standard',
    name: 'Roastery Ground',
    carrier: 'Carbon-Neutral Courier',
    eta: '3–5 business days',
    description: 'Roasted to order and dispatched within 24 hours of cupping.',
    price: 7,
    freeOverSubtotal: STORE_CONFIG.freeShippingThreshold,
  },
  {
    id: 'express',
    name: 'Express Two-Day',
    carrier: 'Priority Air',
    eta: '2 business days',
    description: 'Peak degas transit ideal for fresh single-origin espresso.',
    price: 14,
  },
  {
    id: 'overnight',
    name: 'Next-Morning Courier',
    carrier: 'Dedicated Express',
    eta: 'Next business day',
    description: 'Guaranteed next-morning handoff for gifts and bar restocks.',
    price: 26,
  },
];

export const SUBSCRIPTION_CADENCES = [
  { id: 'every-2-weeks' as const, label: 'Every 2 weeks', helper: 'For daily pour-over brewers' },
  { id: 'every-4-weeks' as const, label: 'Every 4 weeks', helper: 'Our most popular cadence' },
  { id: 'every-6-weeks' as const, label: 'Every 6 weeks', helper: 'Ideal for weekend rituals' },
];

export const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Japan',
  'India',
  'Australia',
  'Germany',
  'Netherlands',
  'Singapore',
];
