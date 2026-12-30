import { ArrowLeft, ArrowRight, Gift, Truck, Zap, Clock } from 'lucide-react';
import { SHIPPING_OPTIONS } from '@/data/store';
import type { DeliveryPreferences } from '@/types/cart';
import { formatCurrency } from '@/utils/format';

interface DeliveryStepProps {
  data: DeliveryPreferences;
  qualifiesForFreeStandard: boolean;
  onChange: (patch: Partial<DeliveryPreferences>) => void;
  onBack: () => void;
  onContinue: () => void;
}

const ICONS = {
  standard: Truck,
  express: Zap,
  overnight: Clock,
};

export const DeliveryStep = ({
  data,
  qualifiesForFreeStandard,
  onChange,
  onBack,
  onContinue,
}: DeliveryStepProps) => (
  <div className="space-y-7">
    <div>
      <h2 className="font-display text-3xl text-[#171513]">Delivery Method</h2>
      <p className="mt-1 text-[0.86rem] text-[#6B645C]">
        Choose courier pace and preferred roasting dispatch window.
      </p>
    </div>

    {/* Shipping Options */}
    <div className="space-y-3">
      {SHIPPING_OPTIONS.map((option) => {
        const Icon = ICONS[option.id];
        const selected = data.shippingMethodId === option.id;
        const effectivePrice =
          option.id === 'standard' && qualifiesForFreeStandard ? 0 : option.price;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange({ shippingMethodId: option.id })}
            className={`flex w-full items-start justify-between gap-4 rounded-[4px] border p-4 text-left transition-all cursor-pointer ${
              selected
                ? 'border-[#171513] bg-white ring-1 ring-[#171513]'
                : 'border-[#171513]/14 bg-white/60 hover:border-[#171513]/38'
            }`}
          >
            <div className="flex items-start gap-3.5">
              <div
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border ${
                  selected
                    ? 'border-[#171513] bg-[#171513] text-[#F7F4EF]'
                    : 'border-[#171513]/12 bg-[#EFEAE1] text-[#5C554E]'
                }`}
              >
                <Icon className="h-4 w-4" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-[#171513]">{option.name}</span>
                  <span className="rounded-[2px] bg-[#EFEAE1] px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.06em] text-[#5C554E]">
                    {option.eta}
                  </span>
                </div>
                <p className="mt-1 text-[0.8rem] text-[#6B645C]">{option.description}</p>
                <p className="mt-0.5 font-mono text-[0.66rem] text-[#847C72]">{option.carrier}</p>
              </div>
            </div>

            <div className="text-right shrink-0 font-mono text-[0.9rem] font-medium font-tabular">
              {effectivePrice === 0 ? (
                <span className="text-[#2E4D34]">FREE</span>
              ) : (
                <span className="text-[#171513]">{formatCurrency(effectivePrice)}</span>
              )}
            </div>
          </button>
        );
      })}
    </div>

    {/* Roast Dispatch Window */}
    <div className="space-y-3 rounded-[4px] border border-[#171513]/10 bg-white/65 p-5">
      <p className="eyebrow">Roast Scheduling</p>
      <div className="grid gap-2.5 sm:grid-cols-3">
        {[
          {
            id: 'next-roast' as const,
            title: 'Next Roast Batch',
            desc: 'Dispatches within 24h',
          },
          {
            id: 'hold-3-days' as const,
            title: 'Rest 3 Days First',
            desc: 'Arrives closer to peak',
          },
          {
            id: 'gift-schedule' as const,
            title: 'Hold for Gift Date',
            desc: 'Coordinate in notes below',
          },
        ].map((item) => {
          const active = data.roastWindow === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange({ roastWindow: item.id })}
              className={`rounded-[3px] border p-3 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#B4532A] bg-[#B4532A]/[0.06]'
                  : 'border-[#171513]/12 bg-white hover:border-[#171513]/32'
              }`}
            >
              <p className="text-[0.82rem] font-medium text-[#171513]">{item.title}</p>
              <p className="mt-0.5 text-[0.72rem] text-[#6B645C]">{item.desc}</p>
            </button>
          );
        })}
      </div>

      <div className="pt-2 space-y-1.5">
        <label
          htmlFor="chk-delivery-notes"
          className="block font-mono text-[0.66rem] uppercase tracking-[0.11em] text-[#5C554E]"
        >
          Courier Instructions (Optional)
        </label>
        <input
          id="chk-delivery-notes"
          type="text"
          value={data.deliveryInstructions}
          onChange={(e) => onChange({ deliveryInstructions: e.target.value })}
          placeholder="Gate code, concierge desk, leave on shaded porch..."
          className="koro-input"
        />
      </div>
    </div>

    {/* Gift Message */}
    <div className="rounded-[4px] border border-[#171513]/10 bg-white/65 p-5 space-y-3">
      <label className="flex items-center justify-between gap-3 cursor-pointer">
        <span className="inline-flex items-center gap-2.5 text-[0.88rem] font-medium text-[#171513]">
          <Gift className="h-4 w-4 text-[#B4532A]" />
          Include handwritten linen gift card (Complimentary)
        </span>
        <input
          type="checkbox"
          checked={data.isGift}
          onChange={(e) => onChange({ isGift: e.target.checked })}
          className="h-4 w-4 accent-[#171513]"
        />
      </label>

      {data.isGift && (
        <textarea
          rows={3}
          value={data.giftMessage}
          onChange={(e) => onChange({ giftMessage: e.target.value })}
          placeholder="Write your message here — prices will be omitted from the packing slip."
          className="koro-input resize-none"
        />
      )}
    </div>

    <div className="flex items-center justify-between gap-4 pt-2">
      <button type="button" onClick={onBack} className="koro-btn-secondary">
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>
      <button type="button" onClick={onContinue} className="koro-btn-primary">
        Continue to Payment
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  </div>
);
