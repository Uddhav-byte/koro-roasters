import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { CheckoutStepper } from './CheckoutStepper';
import { ContactShippingStep } from './ContactShippingStep';
import { DeliveryStep } from './DeliveryStep';
import { PaymentStep } from './PaymentStep';
import { ReviewConfirmStep } from './ReviewConfirmStep';
import { OrderConfirmation } from './OrderConfirmation';
import { PromoAndTotals } from '@/components/cart/PromoAndTotals';
import { useCart } from '@/context/CartContext';
import { useCheckout } from '@/context/CheckoutContext';
import { useToast } from '@/hooks/useToast';
import type { ContactAndShipping, PaymentDetails, PlacedOrder } from '@/types/cart';
import { formatCurrency, getNextRoastDispatchDate } from '@/utils/format';
import { getShippingOption } from '@/utils/pricing';
import {
  detectCardBrand,
  generateOrderNumber,
  validateContactStep,
  validatePaymentStep,
} from '@/utils/validation';
import type { FieldErrors } from '@/utils/validation';

interface CheckoutPageProps {
  onBackToStore: () => void;
  onViewOrders: () => void;
}

export const CheckoutPage = ({ onBackToStore, onViewOrders }: CheckoutPageProps) => {
  const {
    items,
    appliedPromo,
    orderNote,
    applyPromo,
    removePromo,
    getTotalsForShipping,
    clearCart,
  } = useCart();
  const {
    step,
    maxReachedStep,
    contact,
    delivery,
    payment,
    latestOrder,
    setStep,
    updateContact,
    updateDelivery,
    updatePayment,
    recordOrder,
    clearLatestOrder,
  } = useCheckout();
  const { pushToast } = useToast();

  const [contactErrors, setContactErrors] = useState<FieldErrors<keyof ContactAndShipping>>({});
  const [paymentErrors, setPaymentErrors] = useState<FieldErrors<keyof PaymentDetails>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      // Clear confirmation when leaving checkout route if user navigates elsewhere.
      if (latestOrder) clearLatestOrder();
    };
  }, [clearLatestOrder, latestOrder]);

  const totals = useMemo(
    () => getTotalsForShipping(delivery.shippingMethodId),
    [delivery.shippingMethodId, getTotalsForShipping],
  );
  const shippingOption = useMemo(
    () => getShippingOption(delivery.shippingMethodId),
    [delivery.shippingMethodId],
  );

  if (latestOrder) {
    return (
      <OrderConfirmation
        order={latestOrder}
        onContinueShopping={() => {
          clearLatestOrder();
          onBackToStore();
        }}
        onViewOrders={() => {
          clearLatestOrder();
          onViewOrders();
        }}
      />
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-editorial py-24 text-center">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[#171513]/12 bg-[#EFEAE1]">
          <ShoppingBag className="h-6 w-6 text-[#847C72]" />
        </div>
        <h1 className="font-display text-4xl text-[#171513]">Your bag is empty</h1>
        <p className="mt-2 text-[0.92rem] text-[#6B645C]">
          Add a single-origin roast or brewing instrument before checking out.
        </p>
        <button type="button" onClick={onBackToStore} className="mt-7 koro-btn-primary">
          Explore Collection
        </button>
      </div>
    );
  }

  const handleContactContinue = () => {
    const errors = validateContactStep(contact);
    setContactErrors(errors);
    if (Object.keys(errors).length > 0) {
      pushToast({
        title: 'Please check required fields',
        description: 'Complete highlighted contact and address details.',
        tone: 'error',
      });
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentContinue = () => {
    const errors = validatePaymentStep(payment);
    setPaymentErrors(errors);
    if (Object.keys(errors).length > 0) {
      pushToast({
        title: 'Payment details incomplete',
        description: 'Fix highlighted fields or use Fill Test Card.',
        tone: 'error',
      });
      return;
    }
    setStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePlaceOrder = () => {
    setSubmitting(true);
    window.setTimeout(() => {
      const digits = payment.cardNumber.replace(/\D/g, '');
      const order: PlacedOrder = {
        orderNumber: generateOrderNumber(),
        placedAt: new Date().toISOString(),
        estimatedDispatch: getNextRoastDispatchDate(
          delivery.roastWindow === 'hold-3-days' ? 3 : 1,
        ),
        contact: { ...contact },
        delivery: { ...delivery },
        shippingOption,
        paymentSummary: {
          method: payment.method,
          brand: payment.method === 'card' ? detectCardBrand(payment.cardNumber) : undefined,
          last4: payment.method === 'card' ? digits.slice(-4) || '4242' : undefined,
        },
        items: [...items],
        totals: { ...totals },
        appliedPromoCode: appliedPromo?.code,
        orderNote: orderNote || undefined,
      };
      recordOrder(order);
      clearCart();
      setSubmitting(false);
      pushToast({
        title: `Order ${order.orderNumber} confirmed`,
        description: 'Receipt saved to your order history.',
        tone: 'success',
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 680);
  };

  return (
    <div className="container-editorial py-10 md:py-14 animate-fade-in">
      <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#171513]/10 pb-5">
        <button
          type="button"
          onClick={onBackToStore}
          className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#5C554E] hover:text-[#171513] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Return to storefront
        </button>
        <span className="eyebrow">Secure Demo Checkout</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Multi-step form */}
        <div className="lg:col-span-7">
          <CheckoutStepper
            currentStep={step}
            maxReachedStep={maxReachedStep}
            onSelectStep={(next) => {
              setStep(next);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />

          {step === 1 && (
            <ContactShippingStep
              data={contact}
              errors={contactErrors}
              onChange={(patch) => {
                updateContact(patch);
                const cleared = { ...contactErrors };
                (Object.keys(patch) as (keyof ContactAndShipping)[]).forEach((k) => {
                  delete cleared[k];
                });
                setContactErrors(cleared);
              }}
              onContinue={handleContactContinue}
            />
          )}

          {step === 2 && (
            <DeliveryStep
              data={delivery}
              qualifiesForFreeStandard={totals.qualifiesForFreeShipping}
              onChange={updateDelivery}
              onBack={() => setStep(1)}
              onContinue={() => {
                setStep(3);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          )}

          {step === 3 && (
            <PaymentStep
              data={payment}
              errors={paymentErrors}
              onChange={(patch) => {
                updatePayment(patch);
                const cleared = { ...paymentErrors };
                (Object.keys(patch) as (keyof PaymentDetails)[]).forEach((k) => {
                  delete cleared[k];
                });
                setPaymentErrors(cleared);
              }}
              onBack={() => setStep(2)}
              onContinue={handlePaymentContinue}
            />
          )}

          {step === 4 && (
            <ReviewConfirmStep
              contact={contact}
              delivery={delivery}
              shippingOption={shippingOption}
              payment={payment}
              items={items}
              totals={totals}
              submitting={submitting}
              onEditStep={(s) => setStep(s)}
              onBack={() => setStep(3)}
              onPlaceOrder={handlePlaceOrder}
            />
          )}
        </div>

        {/* Right: Sticky order summary */}
        <aside className="lg:col-span-5">
          <div className="lg:sticky lg:top-24 rounded-[4px] border border-[#171513]/12 bg-[#EFEAE1]/55 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#171513]/10 pb-3">
              <h3 className="font-display text-2xl text-[#171513]">Order Summary</h3>
              <span className="font-mono text-[0.7rem] text-[#6B645C]">
                {totals.itemCount} item{totals.itemCount === 1 ? '' : 's'}
              </span>
            </div>

            <ul className="max-h-[300px] overflow-y-auto divide-y divide-[#171513]/8 pr-1">
              {items.map((item) => (
                <li key={item.key} className="flex items-center gap-3 py-3">
                  <div className="relative h-14 w-12 shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full rounded-[2px] object-cover bg-[#E5DDD0]"
                    />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#171513] px-1 font-mono text-[0.64rem] font-medium text-[#F7F4EF]">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[0.84rem] font-medium text-[#171513]">
                      {item.name}
                    </p>
                    <p className="truncate text-[0.72rem] text-[#6B645C]">
                      {item.colorLabel} · {item.sizeLabel} · {item.weightLabel}
                    </p>
                  </div>
                  <span className="font-mono text-[0.82rem] font-tabular text-[#171513] shrink-0">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="border-t border-[#171513]/10 pt-4">
              <PromoAndTotals
                totals={totals}
                appliedPromo={appliedPromo}
                onApplyPromo={applyPromo}
                onRemovePromo={removePromo}
                showTaxLine
              />
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
