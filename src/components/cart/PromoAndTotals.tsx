import { useState } from 'react';
import type { FormEvent } from 'react';
import { Tag, X } from 'lucide-react';
import type { CartTotals, PromoCode } from '@/types/cart';
import { formatCurrency } from '@/utils/format';

interface PromoAndTotalsProps {
  totals: CartTotals;
  appliedPromo: PromoCode | null;
  onApplyPromo: (code: string) => { ok: boolean; error?: string };
  onRemovePromo: () => void;
  showTaxLine?: boolean;
  compact?: boolean;
}

export const PromoAndTotals = ({
  totals,
  appliedPromo,
  onApplyPromo,
  onRemovePromo,
  showTaxLine = false,
  compact = false,
}: PromoAndTotalsProps) => {
  const [input, setInput] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = onApplyPromo(input);
    if (!res.ok) {
      setError(res.error ?? 'Unable to apply code.');
    } else {
      setError(null);
      setInput('');
    }
  };

  return (
    <div className="space-y-4">
      {/* Promo code form */}
      <div>
        {appliedPromo ? (
          <div className="flex items-center justify-between rounded-[3px] border border-[#3E6045]/25 bg-[#3E6045]/10 px-3 py-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] font-medium text-[#2E4D34]">
              <Tag className="h-3.5 w-3.5" />
              {appliedPromo.code}
              <span className="font-sans font-normal text-[#3E6045]">
                — {appliedPromo.description}
              </span>
            </span>
            <button
              type="button"
              onClick={onRemovePromo}
              aria-label="Remove promo code"
              className="p-0.5 text-[#3E6045] hover:text-[#171513] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-1.5">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => {
                  setInput(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Promo code (ROAST15, FREESHIP)"
                aria-label="Promo code"
                className={`flex-1 rounded-[2px] border bg-white px-3 py-2 font-mono text-[0.76rem] uppercase tracking-[0.06em] text-[#171513] placeholder:normal-case placeholder:font-sans placeholder:tracking-normal placeholder:text-[#9A9186] focus:outline-none ${
                  error ? 'border-[#9E342D]' : 'border-[#171513]/15 focus:border-[#171513]'
                }`}
              />
              <button
                type="submit"
                className="rounded-[2px] border border-[#171513]/20 bg-white px-3.5 py-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#171513] hover:bg-[#171513] hover:text-[#F7F4EF] transition-colors cursor-pointer"
              >
                Apply
              </button>
            </div>
            {error && <p className="text-[0.72rem] text-[#9E342D]">{error}</p>}
          </form>
        )}
      </div>

      {/* Breakdown */}
      <dl className={`space-y-2 text-[0.84rem] font-tabular ${compact ? 'text-[0.8rem]' : ''}`}>
        <div className="flex items-center justify-between text-[#5C554E]">
          <dt>Subtotal ({totals.itemCount} item{totals.itemCount === 1 ? '' : 's'})</dt>
          <dd className="font-mono text-[#171513]">{formatCurrency(totals.subtotal)}</dd>
        </div>

        {totals.subscriptionSavings > 0 && (
          <div className="flex items-center justify-between text-[#2E4D34]">
            <dt>Subscription savings</dt>
            <dd className="font-mono">Included (−{formatCurrency(totals.subscriptionSavings)})</dd>
          </div>
        )}

        {totals.promoDiscount > 0 && (
          <div className="flex items-center justify-between text-[#2E4D34]">
            <dt>Promo discount ({appliedPromo?.code})</dt>
            <dd className="font-mono">−{formatCurrency(totals.promoDiscount)}</dd>
          </div>
        )}

        <div className="flex items-center justify-between text-[#5C554E]">
          <dt>Shipping</dt>
          <dd className="font-mono text-[#171513]">
            {totals.shippingCost === 0 ? 'FREE' : formatCurrency(totals.shippingCost)}
          </dd>
        </div>

        {showTaxLine && (
          <div className="flex items-center justify-between text-[#5C554E]">
            <dt>Estimated tax (8%)</dt>
            <dd className="font-mono text-[#171513]">{formatCurrency(totals.tax)}</dd>
          </div>
        )}

        <div className="flex items-baseline justify-between border-t border-[#171513]/12 pt-3 text-[#171513]">
          <dt className="font-medium">
            {showTaxLine ? 'Total' : 'Estimated Total'}
          </dt>
          <dd className="font-mono text-[1.08rem] font-medium">
            {formatCurrency(showTaxLine ? totals.grandTotal : totals.subtotal - totals.promoDiscount + totals.shippingCost)}
          </dd>
        </div>
      </dl>
    </div>
  );
};
