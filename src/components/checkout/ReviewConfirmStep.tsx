import { ArrowLeft, CheckCircle2, Loader2, Pencil } from 'lucide-react';
import type {
  CartItem,
  CartTotals,
  CheckoutStep,
  ContactAndShipping,
  DeliveryPreferences,
  PaymentDetails,
  ShippingOption,
} from '@/types/cart';
import { formatCurrency } from '@/utils/format';
import { detectCardBrand } from '@/utils/validation';

interface ReviewConfirmStepProps {
  contact: ContactAndShipping;
  delivery: DeliveryPreferences;
  shippingOption: ShippingOption;
  payment: PaymentDetails;
  items: CartItem[];
  totals: CartTotals;
  submitting: boolean;
  onEditStep: (step: CheckoutStep) => void;
  onBack: () => void;
  onPlaceOrder: () => void;
}

export const ReviewConfirmStep = ({
  contact,
  delivery,
  shippingOption,
  payment,
  items,
  totals,
  submitting,
  onEditStep,
  onBack,
  onPlaceOrder,
}: ReviewConfirmStepProps) => {
  const digits = payment.cardNumber.replace(/\D/g, '');
  const last4 = digits.slice(-4);
  const brand = detectCardBrand(payment.cardNumber);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-3xl text-[#171513]">Review &amp; Confirm</h2>
        <p className="mt-1 text-[0.86rem] text-[#6B645C]">
          Verify your variants, address, and delivery window before placing your demo order.
        </p>
      </div>

      {/* Editable summary blocks */}
      <div className="divide-y divide-[#171513]/10 rounded-[4px] border border-[#171513]/12 bg-white/75">
        <div className="flex items-start justify-between gap-4 p-4">
          <div>
            <p className="eyebrow">Contact &amp; Shipping</p>
            <p className="mt-1 text-[0.88rem] font-medium text-[#171513]">
              {contact.firstName} {contact.lastName}
            </p>
            <p className="text-[0.82rem] text-[#5C554E]">
              {contact.address}
              {contact.apartment ? `, ${contact.apartment}` : ''}, {contact.city}, {contact.region}{' '}
              {contact.postalCode}, {contact.country}
            </p>
            <p className="text-[0.78rem] text-[#847C72]">
              {contact.email} · {contact.phone}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEditStep(1)}
            className="inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase text-[#B4532A] hover:underline cursor-pointer"
          >
            <Pencil className="h-3 w-3" /> Edit
          </button>
        </div>

        <div className="flex items-start justify-between gap-4 p-4">
          <div>
            <p className="eyebrow">Delivery</p>
            <p className="mt-1 text-[0.88rem] font-medium text-[#171513]">
              {shippingOption.name} · {shippingOption.eta}
            </p>
            <p className="text-[0.8rem] text-[#5C554E]">
              Roast dispatch: {delivery.roastWindow.replace(/-/g, ' ')}
              {delivery.isGift ? ' · Gift card included' : ''}
            </p>
            {delivery.deliveryInstructions && (
              <p className="mt-0.5 text-[0.78rem] italic text-[#847C72]">
                &ldquo;{delivery.deliveryInstructions}&rdquo;
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => onEditStep(2)}
            className="inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase text-[#B4532A] hover:underline cursor-pointer"
          >
            <Pencil className="h-3 w-3" /> Edit
          </button>
        </div>

        <div className="flex items-start justify-between gap-4 p-4">
          <div>
            <p className="eyebrow">Payment</p>
            <p className="mt-1 text-[0.88rem] font-medium text-[#171513]">
              {payment.method === 'card'
                ? `${brand} ending in •••• ${last4 || '4242'}`
                : payment.method === 'express-wallet'
                  ? 'Express Wallet (Simulated)'
                  : 'Bank / UPI Transfer (Simulated)'}
            </p>
            <p className="text-[0.78rem] text-[#847C72]">
              {payment.billingSameAsShipping
                ? 'Billing address matches shipping'
                : `${payment.billingAddress}, ${payment.billingCity} ${payment.billingPostalCode}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onEditStep(3)}
            className="inline-flex items-center gap-1 font-mono text-[0.68rem] uppercase text-[#B4532A] hover:underline cursor-pointer"
          >
            <Pencil className="h-3 w-3" /> Edit
          </button>
        </div>
      </div>

      {/* Items preview */}
      <div className="rounded-[4px] border border-[#171513]/12 bg-white/75 p-4 space-y-3">
        <p className="eyebrow">Items ({totals.itemCount})</p>
        <ul className="divide-y divide-[#171513]/8">
          {items.map((item) => (
            <li key={item.key} className="flex items-center justify-between gap-3 py-2.5 text-[0.84rem]">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-10 rounded-[2px] object-cover bg-[#EFEAE1] shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate font-medium text-[#171513]">
                    {item.quantity} × {item.name}
                  </p>
                  <p className="truncate text-[0.72rem] text-[#6B645C]">
                    {item.colorLabel} · {item.sizeLabel} · {item.weightLabel}
                  </p>
                </div>
              </div>
              <span className="font-mono font-tabular text-[#171513] shrink-0">
                {formatCurrency(item.unitPrice * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between gap-4 pt-2">
        <button type="button" onClick={onBack} disabled={submitting} className="koro-btn-secondary">
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button
          type="button"
          disabled={submitting}
          onClick={onPlaceOrder}
          className="koro-btn-primary px-8"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Confirming Order...
            </>
          ) : (
            <>
              <CheckCircle2 className="h-4 w-4" />
              Place Demo Order · {formatCurrency(totals.grandTotal)}
            </>
          )}
        </button>
      </div>
    </div>
  );
};
