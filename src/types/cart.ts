export type PurchaseType = 'one-time' | 'subscription';

export type SubscriptionCadence = 'every-2-weeks' | 'every-4-weeks' | 'every-6-weeks';

export interface CartItem {
  key: string; // deterministic composite key: productId::colorId::sizeId::weightId::purchaseType::cadence
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  image: string;
  sku: string;
  colorId: string;
  colorLabel: string;
  colorHex: string;
  sizeId: string;
  sizeLabel: string;
  weightId: string;
  weightLabel: string;
  weightGrams: number;
  purchaseType: PurchaseType;
  cadence?: SubscriptionCadence;
  baseUnitPrice: number; // before subscription discount
  unitPrice: number; // effective price per unit
  quantity: number;
}

export interface PromoCode {
  code: string;
  description: string;
  type: 'percent' | 'fixed' | 'free-shipping';
  value: number; // 0.15 for 15%, 10 for $10, 0 for free shipping
  minSubtotal?: number;
}

export interface ShippingOption {
  id: 'standard' | 'express' | 'overnight';
  name: string;
  carrier: string;
  eta: string;
  description: string;
  price: number;
  freeOverSubtotal?: number;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  subscriptionSavings: number;
  promoDiscount: number;
  shippingCost: number;
  tax: number;
  grandTotal: number;
  amountToFreeShipping: number;
  freeShippingProgress: number; // 0..100
  qualifiesForFreeShipping: boolean;
}

export type CheckoutStep = 1 | 2 | 3 | 4;

export type PaymentMethod = 'card' | 'express-wallet' | 'bank-transfer';

export interface ContactAndShipping {
  email: string;
  newsletterOptIn: boolean;
  firstName: string;
  lastName: string;
  address: string;
  apartment: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
  phone: string;
}

export interface DeliveryPreferences {
  shippingMethodId: ShippingOption['id'];
  roastWindow: 'next-roast' | 'hold-3-days' | 'gift-schedule';
  deliveryInstructions: string;
  giftMessage: string;
  isGift: boolean;
}

export interface PaymentDetails {
  method: PaymentMethod;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
  billingSameAsShipping: boolean;
  billingAddress: string;
  billingCity: string;
  billingPostalCode: string;
}

export interface PlacedOrder {
  orderNumber: string;
  placedAt: string;
  estimatedDispatch: string;
  contact: ContactAndShipping;
  delivery: DeliveryPreferences;
  shippingOption: ShippingOption;
  paymentSummary: {
    method: PaymentMethod;
    brand?: string;
    last4?: string;
  };
  items: CartItem[];
  totals: CartTotals;
  appliedPromoCode?: string;
  orderNote?: string;
}

export type ToastTone = 'default' | 'success' | 'error';

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
  actionLabel?: string;
  onAction?: () => void;
}
