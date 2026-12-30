import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import type {
  CheckoutStep,
  ContactAndShipping,
  DeliveryPreferences,
  PaymentDetails,
  PlacedOrder,
} from '@/types/cart';
import { readStorage, writeStorage } from '@/utils/storage';

const CHECKOUT_STORAGE_KEY = 'koro.checkout.draft.v1';
const ORDERS_STORAGE_KEY = 'koro.orders.v1';

export const DEFAULT_CONTACT: ContactAndShipping = {
  email: '',
  newsletterOptIn: true,
  firstName: '',
  lastName: '',
  address: '',
  apartment: '',
  city: '',
  region: '',
  postalCode: '',
  country: 'United States',
  phone: '',
};

export const DEFAULT_DELIVERY: DeliveryPreferences = {
  shippingMethodId: 'standard',
  roastWindow: 'next-roast',
  deliveryInstructions: '',
  giftMessage: '',
  isGift: false,
};

export const DEFAULT_PAYMENT: PaymentDetails = {
  method: 'card',
  cardName: '',
  cardNumber: '',
  expiry: '',
  cvc: '',
  billingSameAsShipping: true,
  billingAddress: '',
  billingCity: '',
  billingPostalCode: '',
};

interface CheckoutDraft {
  step: CheckoutStep;
  maxReachedStep: CheckoutStep;
  contact: ContactAndShipping;
  delivery: DeliveryPreferences;
  payment: Omit<PaymentDetails, 'cardNumber' | 'cvc'>;
}

interface CheckoutContextValue {
  step: CheckoutStep;
  maxReachedStep: CheckoutStep;
  contact: ContactAndShipping;
  delivery: DeliveryPreferences;
  payment: PaymentDetails;
  orders: PlacedOrder[];
  latestOrder: PlacedOrder | null;
  setStep: (step: CheckoutStep) => void;
  updateContact: (patch: Partial<ContactAndShipping>) => void;
  updateDelivery: (patch: Partial<DeliveryPreferences>) => void;
  updatePayment: (patch: Partial<PaymentDetails>) => void;
  resetDraft: () => void;
  recordOrder: (order: PlacedOrder) => void;
  clearLatestOrder: () => void;
}

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export const CheckoutProvider = ({ children }: { children: ReactNode }) => {
  const initialDraft = readStorage<CheckoutDraft | null>(CHECKOUT_STORAGE_KEY, null);

  const [step, setStepState] = useState<CheckoutStep>(initialDraft?.step ?? 1);
  const [maxReachedStep, setMaxReachedStep] = useState<CheckoutStep>(
    initialDraft?.maxReachedStep ?? 1,
  );
  const [contact, setContact] = useState<ContactAndShipping>({
    ...DEFAULT_CONTACT,
    ...(initialDraft?.contact ?? {}),
  });
  const [delivery, setDelivery] = useState<DeliveryPreferences>({
    ...DEFAULT_DELIVERY,
    ...(initialDraft?.delivery ?? {}),
  });
  const [payment, setPayment] = useState<PaymentDetails>({
    ...DEFAULT_PAYMENT,
    ...(initialDraft?.payment ?? {}),
  });
  const [orders, setOrders] = useState<PlacedOrder[]>(() =>
    readStorage<PlacedOrder[]>(ORDERS_STORAGE_KEY, []),
  );
  const [latestOrder, setLatestOrder] = useState<PlacedOrder | null>(null);

  useEffect(() => {
    const draft: CheckoutDraft = {
      step,
      maxReachedStep,
      contact,
      delivery,
      // Never persist sensitive card PAN or CVC to localStorage.
      payment: {
        method: payment.method,
        cardName: payment.cardName,
        expiry: payment.expiry,
        billingSameAsShipping: payment.billingSameAsShipping,
        billingAddress: payment.billingAddress,
        billingCity: payment.billingCity,
        billingPostalCode: payment.billingPostalCode,
      },
    };
    writeStorage(CHECKOUT_STORAGE_KEY, draft);
  }, [contact, delivery, maxReachedStep, payment, step]);

  useEffect(() => {
    writeStorage(ORDERS_STORAGE_KEY, orders);
  }, [orders]);

  const setStep = useCallback((next: CheckoutStep) => {
    setStepState(next);
    setMaxReachedStep((prev) => (next > prev ? next : prev));
  }, []);

  const updateContact = useCallback((patch: Partial<ContactAndShipping>) => {
    setContact((prev) => ({ ...prev, ...patch }));
  }, []);

  const updateDelivery = useCallback((patch: Partial<DeliveryPreferences>) => {
    setDelivery((prev) => ({ ...prev, ...patch }));
  }, []);

  const updatePayment = useCallback((patch: Partial<PaymentDetails>) => {
    setPayment((prev) => ({ ...prev, ...patch }));
  }, []);

  const resetDraft = useCallback(() => {
    setStepState(1);
    setMaxReachedStep(1);
    setDelivery(DEFAULT_DELIVERY);
    setPayment((prev) => ({
      ...DEFAULT_PAYMENT,
      cardName: prev.cardName,
    }));
  }, []);

  const recordOrder = useCallback((order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setLatestOrder(order);
    resetDraft();
  }, [resetDraft]);

  const clearLatestOrder = useCallback(() => setLatestOrder(null), []);

  const value = useMemo<CheckoutContextValue>(
    () => ({
      step,
      maxReachedStep,
      contact,
      delivery,
      payment,
      orders,
      latestOrder,
      setStep,
      updateContact,
      updateDelivery,
      updatePayment,
      resetDraft,
      recordOrder,
      clearLatestOrder,
    }),
    [
      clearLatestOrder,
      contact,
      delivery,
      latestOrder,
      maxReachedStep,
      orders,
      payment,
      recordOrder,
      resetDraft,
      setStep,
      step,
      updateContact,
      updateDelivery,
      updatePayment,
    ],
  );

  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
};

export const useCheckout = () => {
  const ctx = useContext(CheckoutContext);
  if (!ctx) throw new Error('useCheckout must be used within CheckoutProvider');
  return ctx;
};
