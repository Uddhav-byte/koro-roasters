import { Minus, Plus, RefreshCw, ShoppingBag, Heart } from 'lucide-react';
import { SUBSCRIPTION_CADENCES } from '@/data/store';
import type { PurchaseType, SubscriptionCadence } from '@/types/cart';
import type { Product, ResolvedVariant } from '@/types/product';
import { formatCurrency } from '@/utils/format';

interface PurchaseOptionsProps {
  product: Product;
  resolved: ResolvedVariant;
  purchaseType: PurchaseType;
  onPurchaseTypeChange: (next: PurchaseType) => void;
  cadence: SubscriptionCadence;
  onCadenceChange: (next: SubscriptionCadence) => void;
  quantity: number;
  onQuantityChange: (next: number) => void;
  onAddToCart: () => void;
  isSaved: boolean;
  onToggleSave: () => void;
}

export const PurchaseOptions = ({
  product,
  resolved,
  purchaseType,
  onPurchaseTypeChange,
  cadence,
  onCadenceChange,
  quantity,
  onQuantityChange,
  onAddToCart,
  isSaved,
  onToggleSave,
}: PurchaseOptionsProps) => {
  const discountRate = product.isSubscribable ? product.subscriptionDiscountRate : 0;
  const subUnitPrice = Number((resolved.unitPrice * (1 - discountRate)).toFixed(2));
  const effectiveUnitPrice =
    purchaseType === 'subscription' && product.isSubscribable ? subUnitPrice : resolved.unitPrice;
  const lineTotal = effectiveUnitPrice * quantity;
  const soldOut = resolved.stock === 'sold-out';

  return (
    <div className="space-y-5">
      {/* Subscription vs One-Time */}
      {product.isSubscribable && (
        <div className="space-y-2.5">
          <button
            type="button"
            onClick={() => onPurchaseTypeChange('one-time')}
            className={`flex w-full items-center justify-between rounded-[3px] border px-4 py-3 text-left transition-all cursor-pointer ${
              purchaseType === 'one-time'
                ? 'border-[#171513] bg-white ring-1 ring-[#171513]'
                : 'border-[#171513]/14 bg-white/50 hover:border-[#171513]/32'
            }`}
          >
            <span className="flex items-center gap-3">
              <span
                className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                  purchaseType === 'one-time' ? 'border-[#171513]' : 'border-[#8C847A]'
                }`}
              >
                {purchaseType === 'one-time' && (
                  <span className="h-2 w-2 rounded-full bg-[#171513]" />
                )}
              </span>
              <span className="text-[0.86rem] font-medium text-[#171513]">
                One-Time Purchase
              </span>
            </span>
            <span className="font-mono text-[0.86rem] font-medium font-tabular text-[#171513]">
              {formatCurrency(resolved.unitPrice)}
            </span>
          </button>

          <div
            className={`rounded-[3px] border transition-all ${
              purchaseType === 'subscription'
                ? 'border-[#B4532A] bg-[#B4532A]/[0.05] ring-1 ring-[#B4532A]'
                : 'border-[#171513]/14 bg-white/50 hover:border-[#171513]/32'
            }`}
          >
            <button
              type="button"
              onClick={() => onPurchaseTypeChange('subscription')}
              className="flex w-full items-center justify-between px-4 py-3 text-left cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <span
                  className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                    purchaseType === 'subscription' ? 'border-[#B4532A]' : 'border-[#8C847A]'
                  }`}
                >
                  {purchaseType === 'subscription' && (
                    <span className="h-2 w-2 rounded-full bg-[#B4532A]" />
                  )}
                </span>
                <span>
                  <span className="inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-[#171513]">
                    <RefreshCw className="h-3.5 w-3.5 text-[#B4532A]" />
                    Subscribe &amp; Save {Math.round(discountRate * 100)}%
                  </span>
                  <span className="block text-[0.72rem] text-[#6B645C]">
                    Pause, skip, or swap origins anytime
                  </span>
                </span>
              </span>
              <span className="text-right font-tabular">
                <span className="block font-mono text-[0.88rem] font-medium text-[#96421F]">
                  {formatCurrency(subUnitPrice)}
                </span>
                <span className="block font-mono text-[0.68rem] text-[#847C72] line-through">
                  {formatCurrency(resolved.unitPrice)}
                </span>
              </span>
            </button>

            {purchaseType === 'subscription' && (
              <div className="border-t border-[#B4532A]/15 px-4 pb-3.5 pt-3">
                <label className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[#6B645C] mb-1.5">
                  Delivery Cadence
                </label>
                <select
                  value={cadence}
                  onChange={(e) => onCadenceChange(e.target.value as SubscriptionCadence)}
                  className="w-full rounded-[2px] border border-[#171513]/16 bg-white px-3 py-2 text-[0.84rem] text-[#171513] focus:outline-none focus:border-[#B4532A]"
                >
                  {SUBSCRIPTION_CADENCES.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label} — {opt.helper}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Quantity + CTA */}
      <div className="flex items-stretch gap-3">
        <div className="flex items-center rounded-[2px] border border-[#171513]/18 bg-white">
          <button
            type="button"
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="flex h-full items-center justify-center px-3 text-[#171513] hover:bg-[#EFEAE1] disabled:opacity-35 cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-9 text-center font-mono text-[0.88rem] font-medium font-tabular text-[#171513]">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => onQuantityChange(Math.min(20, quantity + 1))}
            aria-label="Increase quantity"
            className="flex h-full items-center justify-center px-3 text-[#171513] hover:bg-[#EFEAE1] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          disabled={soldOut}
          onClick={onAddToCart}
          className="koro-btn-primary flex-1 py-3.5"
        >
          <ShoppingBag className="h-4 w-4" />
          {soldOut
            ? 'Variant Sold Out'
            : `Add to Bag · ${formatCurrency(lineTotal)}`}
        </button>

        <button
          type="button"
          onClick={onToggleSave}
          aria-label={isSaved ? 'Remove from saved' : 'Save item'}
          className={`flex w-12 shrink-0 items-center justify-center rounded-[2px] border transition-colors cursor-pointer ${
            isSaved
              ? 'border-[#B4532A] bg-[#B4532A]/10 text-[#B4532A]'
              : 'border-[#171513]/18 bg-white text-[#4A433C] hover:border-[#171513]'
          }`}
        >
          <Heart className="h-4.5 w-4.5" fill={isSaved ? '#B4532A' : 'none'} />
        </button>
      </div>
    </div>
  );
};
