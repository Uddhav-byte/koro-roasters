import type { ContactAndShipping, PaymentDetails } from '@/types/cart';

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const detectCardBrand = (rawNumber: string): string => {
  const digits = rawNumber.replace(/\D/g, '');
  if (/^4/.test(digits)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'Amex';
  if (/^6(?:011|5)/.test(digits)) return 'Discover';
  return 'Card';
};

export const formatCardNumber = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  const groups = digits.match(/.{1,4}/g);
  return groups ? groups.join(' ') : '';
};

export const formatExpiry = (raw: string): string => {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
};

export const isValidLuhn = (rawNumber: string): boolean => {
  const digits = rawNumber.replace(/\D/g, '');
  if (digits.length < 13 || digits.length > 16) return false;
  let sum = 0;
  let doubleNext = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let n = Number(digits[i]);
    if (doubleNext) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    doubleNext = !doubleNext;
  }
  return sum % 10 === 0;
};

export const validateContactStep = (
  data: ContactAndShipping,
): FieldErrors<keyof ContactAndShipping> => {
  const errors: FieldErrors<keyof ContactAndShipping> = {};
  if (!EMAIL_REGEX.test(data.email.trim())) {
    errors.email = 'Enter a valid email address for order receipts.';
  }
  if (data.firstName.trim().length < 2) {
    errors.firstName = 'First name is required.';
  }
  if (data.lastName.trim().length < 2) {
    errors.lastName = 'Last name is required.';
  }
  if (data.address.trim().length < 5) {
    errors.address = 'Enter a complete street address.';
  }
  if (data.city.trim().length < 2) {
    errors.city = 'City is required.';
  }
  if (data.region.trim().length < 2) {
    errors.region = 'State or region is required.';
  }
  if (data.postalCode.trim().length < 4) {
    errors.postalCode = 'Enter a valid postal code.';
  }
  if (data.phone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Provide a contact phone number for courier updates.';
  }
  return errors;
};

export const validatePaymentStep = (
  data: PaymentDetails,
): FieldErrors<keyof PaymentDetails> => {
  const errors: FieldErrors<keyof PaymentDetails> = {};
  if (data.method !== 'card') return errors;

  if (data.cardName.trim().length < 3) {
    errors.cardName = 'Enter the name printed on the card.';
  }
  const rawDigits = data.cardNumber.replace(/\D/g, '');
  if (!isValidLuhn(rawDigits)) {
    errors.cardNumber = 'Enter a valid card number (or click Fill Test Card).';
  }
  const match = data.expiry.match(/^(\d{2})\/(\d{2})$/);
  if (!match) {
    errors.expiry = 'Use MM/YY format.';
  } else {
    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    if (month < 1 || month > 12) {
      errors.expiry = 'Month must be 01–12.';
    } else if (year < currentYear || (year === currentYear && month < currentMonth)) {
      errors.expiry = 'This card appears to be expired.';
    }
  }
  if (!/^\d{3,4}$/.test(data.cvc.trim())) {
    errors.cvc = 'Enter a 3 or 4 digit security code.';
  }
  if (!data.billingSameAsShipping) {
    if (data.billingAddress.trim().length < 5) {
      errors.billingAddress = 'Billing street address is required.';
    }
    if (data.billingCity.trim().length < 2) {
      errors.billingCity = 'Billing city is required.';
    }
    if (data.billingPostalCode.trim().length < 4) {
      errors.billingPostalCode = 'Billing postal code is required.';
    }
  }
  return errors;
};

export const generateOrderNumber = (): string => {
  const year = new Date().getFullYear();
  const code = Math.floor(1000 + Math.random() * 8999);
  return `KRO-${year}-${code}`;
};
