import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import type { Product, ResolvedVariant, SelectedVariant } from '@/types/product';
import { formatCurrency } from '@/utils/format';

interface VariantSelectorProps {
  product: Product;
  selection: SelectedVariant;
  resolved: ResolvedVariant;
  onChange: (patch: Partial<SelectedVariant>) => void;
}

export const VariantSelector = ({
  product,
  selection,
  resolved,
  onChange,
}: VariantSelectorProps) => (
  <div className="space-y-6">
    {/* Color / Finish Swatches */}
    <div>
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#5C554E]">
          {product.variantLabels.color}:{' '}
          <strong className="font-medium text-[#171513]">{resolved.color.label}</strong>
        </span>
        {resolved.color.priceDelta !== 0 && (
          <span className="font-mono text-[0.7rem] text-[#847C72] font-tabular">
            {resolved.color.priceDelta > 0 ? '+' : ''}
            {formatCurrency(resolved.color.priceDelta, false)}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-2.5" role="radiogroup" aria-label={product.variantLabels.color}>
        {product.colors.map((color) => {
          const active = color.id === selection.colorId;
          return (
            <button
              key={color.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange({ colorId: color.id })}
              className={`group flex items-center gap-2.5 rounded-[3px] border px-3 py-2 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#171513] bg-white shadow-[0_2px_10px_rgba(23,21,19,0.06)]'
                  : 'border-[#171513]/14 bg-transparent hover:border-[#171513]/35 hover:bg-white/60'
              }`}
            >
              <span
                className={`h-5 w-5 rounded-full border shrink-0 transition-transform ${
                  active ? 'border-[#171513] scale-105 ring-2 ring-[#171513]/15' : 'border-[#171513]/25'
                }`}
                style={{ backgroundColor: color.hex }}
              />
              <span className="text-[0.82rem] font-medium text-[#171513]">
                {color.label}
              </span>
              {color.priceDelta !== 0 && (
                <span className="font-mono text-[0.68rem] text-[#847C72]">
                  {color.priceDelta > 0 ? `+${formatCurrency(color.priceDelta, false)}` : formatCurrency(color.priceDelta, false)}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>

    {/* Size / Grind Profile */}
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#5C554E]">
          {product.variantLabels.size}:{' '}
          <strong className="font-medium text-[#171513]">{resolved.size.label}</strong>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2.5" role="radiogroup" aria-label={product.variantLabels.size}>
        {product.sizes.map((size) => {
          const active = size.id === selection.sizeId;
          return (
            <button
              key={size.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange({ sizeId: size.id })}
              className={`flex flex-col items-start rounded-[3px] border px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#171513] bg-[#171513] text-[#F7F4EF]'
                  : 'border-[#171513]/14 bg-white/70 text-[#171513] hover:border-[#171513]/40'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className="text-[0.84rem] font-medium">{size.label}</span>
                {size.priceDelta > 0 && (
                  <span
                    className={`font-mono text-[0.68rem] ${
                      active ? 'text-[#E5B89E]' : 'text-[#847C72]'
                    }`}
                  >
                    +{formatCurrency(size.priceDelta, false)}
                  </span>
                )}
              </div>
              <span
                className={`mt-0.5 text-[0.7rem] ${
                  active ? 'text-[#D0C8BD]' : 'text-[#736B62]'
                }`}
              >
                {size.sublabel}
              </span>
            </button>
          );
        })}
      </div>
    </div>

    {/* Weight / Tier */}
    <div>
      <div className="mb-2.5 flex items-center justify-between">
        <span className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.12em] text-[#5C554E]">
          {product.variantLabels.weight}:{' '}
          <strong className="font-medium text-[#171513]">{resolved.weight.label}</strong>
        </span>
        {resolved.pricePer100g && (
          <span className="font-mono text-[0.7rem] text-[#847C72] font-tabular">
            {formatCurrency(resolved.pricePer100g)} / 100 g
          </span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label={product.variantLabels.weight}>
        {product.weights.map((weight) => {
          const active = weight.id === selection.weightId;
          const soldOut = weight.stock === 'sold-out';
          return (
            <button
              key={weight.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange({ weightId: weight.id })}
              className={`relative flex flex-col items-start rounded-[3px] border px-3 py-2.5 text-left transition-all cursor-pointer ${
                active
                  ? 'border-[#171513] bg-white ring-1 ring-[#171513]'
                  : 'border-[#171513]/14 bg-white/55 hover:border-[#171513]/38'
              } ${soldOut ? 'opacity-65' : ''}`}
            >
              {weight.badge && (
                <span
                  className={`mb-1 inline-block rounded-[2px] px-1.5 py-0.5 font-mono text-[0.58rem] font-medium uppercase tracking-[0.06em] ${
                    soldOut
                      ? 'bg-[#9E342D]/12 text-[#862822]'
                      : 'bg-[#B4532A]/12 text-[#96421F]'
                  }`}
                >
                  {weight.badge}
                </span>
              )}
              <span className={`font-mono text-[0.86rem] font-medium text-[#171513] ${soldOut ? 'line-through' : ''}`}>
                {weight.label}
              </span>
              <span className="mt-0.5 font-mono text-[0.7rem] text-[#6B645C] font-tabular">
                {weight.priceDelta > 0
                  ? `+${formatCurrency(weight.priceDelta, false)}`
                  : 'Base'}
              </span>
            </button>
          );
        })}
      </div>
    </div>

    {/* Stock & SKU Readout */}
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[#171513]/8 bg-[#EFEAE1]/70 px-3.5 py-2.5">
      <div className="inline-flex items-center gap-2 text-[0.78rem]">
        {resolved.stock === 'in-stock' && (
          <>
            <CheckCircle2 className="h-4 w-4 text-[#3E6045]" />
            <span className="text-[#2E4D34] font-medium">In stock · Ready for next roast dispatch</span>
          </>
        )}
        {resolved.stock === 'low-stock' && (
          <>
            <AlertCircle className="h-4 w-4 text-[#996523]" />
            <span className="text-[#7A4F16] font-medium">
              Low stock · Only {resolved.stockCount ?? 3} left in this finish
            </span>
          </>
        )}
        {resolved.stock === 'sold-out' && (
          <>
            <XCircle className="h-4 w-4 text-[#9E342D]" />
            <span className="text-[#862822] font-medium">Sold out · Choose another weight or finish</span>
          </>
        )}
      </div>
      <span className="font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[#847C72]">
        SKU: {resolved.sku}
      </span>
    </div>
  </div>
);
