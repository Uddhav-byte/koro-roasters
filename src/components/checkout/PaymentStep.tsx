import { ArrowLeft, ArrowRight, CreditCard, Lock, Landmark, Smartphone, Sparkles } from 'lucide-react';
import type { PaymentDetails, PaymentMethod } from '@/types/cart';
import {
  detectCardBrand,
  formatCardNumber,
  formatExpiry,
} from '@/utils/validation';
import type { FieldErrors } from '@/utils/validation';

interface PaymentStepProps {
  data: PaymentDetails;
  errors: FieldErrors<keyof PaymentDetails>;
  onChange: (patch: Partial<PaymentDetails>) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const PaymentStep = ({
  data,
  errors,
  onChange,
  onBack,
  onContinue,
}: PaymentStepProps) => {
  const brand = detectCardBrand(data.cardNumber);
  const maskedPreview = data.cardNumber
    ? data.cardNumber.padEnd(19, '•').slice(0, 19)
    : '•••• •••• •••• ••••';

  const fillTestCard = () => {
    onChange({
      method: 'card',
      cardName: 'Kenji Sato',
      cardNumber: '4242 4242 4242 4242',
      expiry: '08/29',
      cvc: '424',
    });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onContinue();
      }}
      noValidate
      className="space-y-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl text-[#171513]">Payment Details</h2>
          <p className="mt-1 text-[0.86rem] text-[#6B645C]">
            Simulated storefront checkout — no real card will be charged.
          </p>
        </div>
        {data.method === 'card' && (
          <button
            type="button"
            onClick={fillTestCard}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#B4532A]/30 bg-[#B4532A]/8 px-3 py-1.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.09em] text-[#96421F] hover:bg-[#B4532A]/16 transition-colors cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Fill Test Card
          </button>
        )}
      </div>

      {/* Method Selector */}
      <div className="grid grid-cols-3 gap-2.5">
        {(
          [
            { id: 'card', label: 'Card', icon: CreditCard },
            { id: 'express-wallet', label: 'Express Pay', icon: Smartphone },
            { id: 'bank-transfer', label: 'Bank / UPI', icon: Landmark },
          ] as { id: PaymentMethod; label: string; icon: typeof CreditCard }[]
        ).map(({ id, label, icon: Icon }) => {
          const active = data.method === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange({ method: id })}
              className={`flex flex-col items-center gap-1.5 rounded-[3px] border py-3.5 px-2 text-center transition-all cursor-pointer ${
                active
                  ? 'border-[#171513] bg-[#171513] text-[#F7F4EF]'
                  : 'border-[#171513]/14 bg-white/70 text-[#4A433C] hover:border-[#171513]/38'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[0.76rem] font-medium uppercase tracking-[0.08em]">
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {data.method === 'card' && (
        <div className="space-y-5 rounded-[4px] border border-[#171513]/10 bg-white/65 p-5">
          {/* Tactile minimal card preview */}
          <div className="relative overflow-hidden rounded-[6px] bg-gradient-to-br from-[#231F1C] via-[#171513] to-[#34271E] p-5 text-[#F7F4EF] shadow-md">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-[#B8AEA2]">
                Kōro Demo Card
              </span>
              <span className="font-mono text-[0.74rem] font-medium text-[#E5B89E]">
                {brand}
              </span>
            </div>
            <p className="mt-6 font-mono text-[1.15rem] tracking-[0.18em] text-[#F7F4EF]">
              {maskedPreview}
            </p>
            <div className="mt-5 flex items-end justify-between text-[0.72rem]">
              <div>
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#9C9388]">
                  Cardholder
                </p>
                <p className="mt-0.5 uppercase tracking-[0.06em]">
                  {data.cardName || 'YOUR NAME'}
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[0.58rem] uppercase tracking-[0.14em] text-[#9C9388]">
                  Expires
                </p>
                <p className="mt-0.5 font-mono">{data.expiry || 'MM/YY'}</p>
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="chk-card-name"
              className="block font-mono text-[0.66rem] uppercase tracking-[0.11em] text-[#5C554E]"
            >
              Name on Card <span className="text-[#B4532A]">*</span>
            </label>
            <input
              id="chk-card-name"
              type="text"
              value={data.cardName}
              onChange={(e) => onChange({ cardName: e.target.value })}
              placeholder="Kenji Sato"
              autoComplete="cc-name"
              className={`koro-input ${errors.cardName ? 'koro-input-error' : ''}`}
            />
            {errors.cardName && (
              <p className="text-[0.73rem] text-[#9E342D]">{errors.cardName}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="chk-card-number"
                className="font-mono text-[0.66rem] uppercase tracking-[0.11em] text-[#5C554E]"
              >
                Card Number <span className="text-[#B4532A]">*</span>
              </label>
              <span className="font-mono text-[0.66rem] text-[#847C72]">{brand}</span>
            </div>
            <input
              id="chk-card-number"
              type="text"
              inputMode="numeric"
              value={data.cardNumber}
              onChange={(e) => onChange({ cardNumber: formatCardNumber(e.target.value) })}
              placeholder="4242 4242 4242 4242"
              autoComplete="cc-number"
              className={`koro-input font-mono tracking-[0.06em] ${errors.cardNumber ? 'koro-input-error' : ''}`}
            />
            {errors.cardNumber && (
              <p className="text-[0.73rem] text-[#9E342D]">{errors.cardNumber}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="chk-expiry"
                className="block font-mono text-[0.66rem] uppercase tracking-[0.11em] text-[#5C554E]"
              >
                Expiry (MM/YY) <span className="text-[#B4532A]">*</span>
              </label>
              <input
                id="chk-expiry"
                type="text"
                inputMode="numeric"
                value={data.expiry}
                onChange={(e) => onChange({ expiry: formatExpiry(e.target.value) })}
                placeholder="08/29"
                autoComplete="cc-exp"
                className={`koro-input font-mono ${errors.expiry ? 'koro-input-error' : ''}`}
              />
              {errors.expiry && (
                <p className="text-[0.73rem] text-[#9E342D]">{errors.expiry}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="chk-cvc"
                className="block font-mono text-[0.66rem] uppercase tracking-[0.11em] text-[#5C554E]"
              >
                Security Code <span className="text-[#B4532A]">*</span>
              </label>
              <input
                id="chk-cvc"
                type="text"
                inputMode="numeric"
                value={data.cvc}
                onChange={(e) => onChange({ cvc: e.target.value.replace(/\D/g, '').slice(0, 4) })}
                placeholder="424"
                autoComplete="cc-csc"
                className={`koro-input font-mono ${errors.cvc ? 'koro-input-error' : ''}`}
              />
              {errors.cvc && (
                <p className="text-[0.73rem] text-[#9E342D]">{errors.cvc}</p>
              )}
            </div>
          </div>

          {/* Billing toggle */}
          <div className="border-t border-[#171513]/8 pt-4 space-y-3">
            <label className="inline-flex items-center gap-2.5 text-[0.84rem] text-[#2B2723] cursor-pointer">
              <input
                type="checkbox"
                checked={data.billingSameAsShipping}
                onChange={(e) => onChange({ billingSameAsShipping: e.target.checked })}
                className="h-4 w-4 accent-[#171513]"
              />
              Billing address matches shipping address
            </label>

            {!data.billingSameAsShipping && (
              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <input
                    type="text"
                    placeholder="Billing street address"
                    value={data.billingAddress}
                    onChange={(e) => onChange({ billingAddress: e.target.value })}
                    className={`koro-input ${errors.billingAddress ? 'koro-input-error' : ''}`}
                  />
                  {errors.billingAddress && (
                    <p className="mt-1 text-[0.72rem] text-[#9E342D]">{errors.billingAddress}</p>
                  )}
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="City"
                    value={data.billingCity}
                    onChange={(e) => onChange({ billingCity: e.target.value })}
                    className={`koro-input ${errors.billingCity ? 'koro-input-error' : ''}`}
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Postal code"
                    value={data.billingPostalCode}
                    onChange={(e) => onChange({ billingPostalCode: e.target.value })}
                    className={`koro-input ${errors.billingPostalCode ? 'koro-input-error' : ''}`}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {data.method === 'express-wallet' && (
        <div className="rounded-[4px] border border-[#171513]/12 bg-white/75 p-6 text-center space-y-2">
          <Smartphone className="mx-auto h-6 w-6 text-[#B4532A]" />
          <h3 className="font-medium text-[#171513]">Simulated Express Wallet</h3>
          <p className="mx-auto max-w-sm text-[0.83rem] text-[#6B645C]">
            Proceeding will simulate instant tokenized authorization in the final review step.
            No external wallet popup will be triggered.
          </p>
        </div>
      )}

      {data.method === 'bank-transfer' && (
        <div className="rounded-[4px] border border-[#171513]/12 bg-white/75 p-6 text-center space-y-2">
          <Landmark className="mx-auto h-6 w-6 text-[#B4532A]" />
          <h3 className="font-medium text-[#171513]">Instant Bank / UPI Demo Transfer</h3>
          <p className="mx-auto max-w-sm text-[0.83rem] text-[#6B645C]">
            A mock reference ID will be attached to your receipt on order confirmation.
            Roasting begins immediately after simulated verification.
          </p>
        </div>
      )}

      <div className="flex items-center gap-2 rounded-[3px] border border-[#3E6045]/20 bg-[#3E6045]/8 px-3.5 py-2.5 text-[0.76rem] text-[#2E4D34]">
        <Lock className="h-3.5 w-3.5 shrink-0" />
        Card numbers and security codes are never saved to browser storage or transmitted anywhere.
      </div>

      <div className="flex items-center justify-between gap-4 pt-2">
        <button type="button" onClick={onBack} className="koro-btn-secondary">
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>
        <button type="submit" className="koro-btn-primary">
          Review Order
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  );
};
