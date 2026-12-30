import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { PillBadge, RatingStars } from '@/components/ui/BrandPrimitives';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import type { Product } from '@/types/product';
import { formatCurrency } from '@/utils/format';
import { getDefaultSelection, resolveVariant } from '@/utils/variants';

interface ProductCardProps {
  product: Product;
  onOpenProduct: (slug: string) => void;
}

export const ProductCard = ({ product, onOpenProduct }: ProductCardProps) => {
  const [selectedColorId, setSelectedColorId] = useState(product.defaultColorId);
  const { addItem } = useCart();
  const { isSaved, toggleSaved } = useWishlist();

  const saved = isSaved(product.id);
  const defaults = getDefaultSelection(product);
  const activeColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];

  const previewVariant = resolveVariant(product, {
    ...defaults,
    colorId: activeColor.id,
  });

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addItem({
      product,
      selection: {
        ...defaults,
        colorId: activeColor.id,
      },
      quantity: 1,
      purchaseType: 'one-time',
      openDrawer: false,
    });
  };

  return (
    <article className="group flex flex-col">
      {/* Image Frame */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenProduct(product.slug)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenProduct(product.slug);
          }
        }}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-[3px] bg-[#EFEAE1] cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          style={{ filter: activeColor.previewFilter ?? 'none' }}
          className="h-full w-full object-cover object-center transition-all duration-700 group-hover:scale-[1.035]"
        />

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <PillBadge tone={product.badge === 'Limited Lot' ? 'accent' : 'dark'}>
              {product.badge}
            </PillBadge>
          )}
        </div>

        {/* Wishlist toggle */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleSaved(product.id, product.name);
          }}
          aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#F7F4EF]/85 backdrop-blur-sm text-[#171513] transition-all hover:bg-white hover:scale-105 cursor-pointer"
        >
          <Heart
            className="h-3.5 w-3.5"
            fill={saved ? '#B4532A' : 'none'}
            stroke={saved ? '#B4532A' : 'currentColor'}
          />
        </button>

        {/* Quick Add Bar */}
        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100">
          <button
            type="button"
            disabled={previewVariant.stock === 'sold-out'}
            onClick={handleQuickAdd}
            className="flex w-full items-center justify-center gap-1.5 rounded-[2px] bg-[#171513]/92 backdrop-blur-sm py-2.5 px-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.1em] text-[#F7F4EF] hover:bg-[#B4532A] transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            {previewVariant.stock === 'sold-out'
              ? 'Sold Out'
              : `Quick Add · ${previewVariant.weight.label} · ${formatCurrency(previewVariant.unitPrice, false)}`}
          </button>
        </div>
      </div>

      {/* Metadata */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-start justify-between gap-2">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.1em] text-[#847C72] truncate">
            {product.originOrSeries}
          </p>
          <RatingStars rating={product.rating} compact />
        </div>

        <button
          type="button"
          onClick={() => onOpenProduct(product.slug)}
          className="mt-1 text-left cursor-pointer"
        >
          <h3 className="text-[0.97rem] font-medium text-[#171513] group-hover:text-[#B4532A] transition-colors leading-snug">
            {product.name}
          </h3>
        </button>

        <p className="mt-0.5 text-[0.8rem] text-[#6B645C] line-clamp-1">
          {product.tastingNotes ? product.tastingNotes.slice(0, 3).join(' · ') : product.subtitle}
        </p>

        {/* Footer: Swatches + Price */}
        <div className="mt-auto pt-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5" role="group" aria-label={`${product.name} color options`}>
            {product.colors.map((color) => {
              const selected = color.id === activeColor.id;
              return (
                <button
                  key={color.id}
                  type="button"
                  title={`${color.label}${color.priceDelta ? ` (+${formatCurrency(color.priceDelta, false)})` : ''}`}
                  aria-label={`Select ${color.label}`}
                  aria-pressed={selected}
                  onClick={() => setSelectedColorId(color.id)}
                  className={`flex h-5 w-5 items-center justify-center rounded-full border transition-all cursor-pointer ${
                    selected ? 'border-[#171513] scale-105' : 'border-transparent hover:border-[#8C847A]'
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-[#171513]/20"
                    style={{ backgroundColor: color.hex }}
                  />
                </button>
              );
            })}
            <span className="ml-1 text-[0.7rem] text-[#847C72] hidden sm:inline truncate max-w-[105px]">
              {activeColor.label}
            </span>
          </div>

          <div className="flex items-baseline gap-1.5 shrink-0 font-tabular">
            {previewVariant.compareAtPrice && (
              <span className="font-mono text-[0.72rem] text-[#9A9186] line-through">
                {formatCurrency(previewVariant.compareAtPrice, false)}
              </span>
            )}
            <span className="font-mono text-[0.86rem] font-medium text-[#171513]">
              {formatCurrency(previewVariant.unitPrice, false)}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
