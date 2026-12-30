import { Minus, Plus, RefreshCw, Trash2, Truck } from 'lucide-react';
import { STORE_CONFIG } from '@/data/store';
import type { CartItem } from '@/types/cart';
import { formatCurrency } from '@/utils/format';

export const FreeShippingMeter = ({
  subtotal,
  amountRemaining,
  progress,
  qualifies,
}: {
  subtotal: number;
  amountRemaining: number;
  progress: number;
  qualifies: boolean;
}) => (
  <div className="border-b border-[#171513]/10 bg-[#EFEAE1]/65 px-5 py-3.5">
    <div className="flex items-center justify-between gap-2 text-[0.76rem]">
      <span className="inline-flex items-center gap-1.5 text-[#2B2723]">
        <Truck className={`h-3.5 w-3.5 ${qualifies ? 'text-[#3E6045]' : 'text-[#B4532A]'}`} />
        {qualifies ? (
          <strong className="font-medium text-[#2E4D34]">
            Complimentary carbon-neutral shipping unlocked
          </strong>
        ) : (
          <span>
            Add <strong className="font-mono font-medium">{formatCurrency(amountRemaining)}</strong>{' '}
            for free shipping over ${STORE_CONFIG.freeShippingThreshold}
          </span>
        )}
      </span>
      <span className="font-mono text-[0.66rem] text-[#847C72] font-tabular">
        {subtotal > 0 ? `${progress}%` : '0%'}
      </span>
    </div>
    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DED6C8]">
      <div
        className={`h-full rounded-full transition-all duration-500 ${
          qualifies ? 'bg-[#3E6045]' : 'bg-[#B4532A]'
        }`}
        style={{ width: `${progress}%` }}
      />
    </div>
  </div>
);

export const CartLineItemRow = ({
  item,
  onUpdateQuantity,
  onRemove,
  onNavigateProduct,
}: {
  item: CartItem;
  onUpdateQuantity: (key: string, qty: number) => void;
  onRemove: (key: string) => void;
  onNavigateProduct: (slug: string) => void;
}) => (
  <div className="flex gap-3.5 py-4 border-b border-[#171513]/8 last:border-b-0">
    <button
      type="button"
      onClick={() => onNavigateProduct(item.slug)}
      className="h-24 w-20 shrink-0 overflow-hidden rounded-[3px] bg-[#EFEAE1] cursor-pointer"
    >
      <img
        src={item.image}
        alt={item.name}
        className="h-full w-full object-cover"
      />
    </button>

    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => onNavigateProduct(item.slug)}
          className="text-left text-[0.88rem] font-medium leading-snug text-[#171513] hover:text-[#B4532A] transition-colors cursor-pointer"
        >
          {item.name}
        </button>
        <button
          type="button"
          onClick={() => onRemove(item.key)}
          aria-label={`Remove ${item.name}`}
          className="p-1 text-[#9A9186] hover:text-[#9E342D] transition-colors cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Selected Variant Tags */}
      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.72rem] text-[#6B645C]">
        <span className="inline-flex items-center gap-1">
          <span
            className="h-2.5 w-2.5 rounded-full border border-[#171513]/20"
            style={{ backgroundColor: item.colorHex }}
          />
          {item.colorLabel}
        </span>
        <span>·</span>
        <span>{item.sizeLabel}</span>
        <span>·</span>
        <span className="font-mono text-[0.69rem]">{item.weightLabel}</span>
      </div>

      {item.purchaseType === 'subscription' && (
        <p className="mt-1 inline-flex items-center gap-1 font-mono text-[0.64rem] uppercase tracking-[0.06em] text-[#96421F]">
          <RefreshCw className="h-3 w-3" />
          Auto-ship · {item.cadence?.replace(/-/g, ' ')}
        </p>
      )}

      {/* Bottom: Qty stepper + Line Price */}
      <div className="mt-auto pt-3 flex items-center justify-between gap-2">
        <div className="inline-flex items-center rounded-[2px] border border-[#171513]/15 bg-white">
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
            aria-label={`Decrease quantity of ${item.name}`}
            className="px-2 py-1 text-[#4A433C] hover:bg-[#EFEAE1] cursor-pointer"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="w-7 text-center font-mono text-[0.78rem] font-medium font-tabular text-[#171513]">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
            aria-label={`Increase quantity of ${item.name}`}
            className="px-2 py-1 text-[#4A433C] hover:bg-[#EFEAE1] cursor-pointer"
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>

        <div className="text-right font-tabular">
          {item.baseUnitPrice > item.unitPrice && (
            <span className="mr-1.5 font-mono text-[0.7rem] text-[#9A9186] line-through">
              {formatCurrency(item.baseUnitPrice * item.quantity)}
            </span>
          )}
          <span className="font-mono text-[0.84rem] font-medium text-[#171513]">
            {formatCurrency(item.unitPrice * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  </div>
);
