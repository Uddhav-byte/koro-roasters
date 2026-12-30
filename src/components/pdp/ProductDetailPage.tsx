import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { ProductGallery } from './ProductGallery';
import { VariantSelector } from './VariantSelector';
import { PurchaseOptions } from './PurchaseOptions';
import { BrewRatioGuide } from './BrewRatioGuide';
import { TastingAndSpecs } from './TastingAndSpecs';
import { ProductCard } from '@/components/home/ProductCard';
import { RatingStars } from '@/components/ui/BrandPrimitives';
import { getPairingsForProduct } from '@/data';
import { REVIEWS } from '@/data/reviewsAndJournal';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import type { PurchaseType, SubscriptionCadence } from '@/types/cart';
import type { Product, SelectedVariant } from '@/types/product';
import { formatCurrency } from '@/utils/format';
import { getDefaultSelection, resolveVariant } from '@/utils/variants';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onOpenProduct: (slug: string) => void;
}

export const ProductDetailPage = ({
  product,
  onBack,
  onOpenProduct,
}: ProductDetailPageProps) => {
  const [selection, setSelection] = useState<SelectedVariant>(() =>
    getDefaultSelection(product),
  );
  const [purchaseType, setPurchaseType] = useState<PurchaseType>('one-time');
  const [cadence, setCadence] = useState<SubscriptionCadence>('every-4-weeks');
  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCart();
  const { isSaved, toggleSaved } = useWishlist();

  useEffect(() => {
    setSelection(getDefaultSelection(product));
    setPurchaseType('one-time');
    setQuantity(1);
  }, [product]);

  const resolved = useMemo(
    () => resolveVariant(product, selection),
    [product, selection],
  );

  const pairings = useMemo(() => getPairingsForProduct(product), [product]);
  const productReviews = useMemo(() => {
    const exact = REVIEWS.filter((r) => r.productId === product.id);
    return exact.length > 0 ? exact : REVIEWS.slice(0, 2);
  }, [product.id]);

  const handleVariantChange = (patch: Partial<SelectedVariant>) => {
    setSelection((prev) => ({ ...prev, ...patch }));
  };

  const handleAddToCart = () => {
    addItem({
      product,
      selection,
      quantity,
      purchaseType,
      cadence,
      openDrawer: true,
    });
  };

  return (
    <div className="animate-fade-in">
      {/* Breadcrumb */}
      <div className="border-b border-[#171513]/8 bg-[#EFEAE1]/45">
        <div className="container-editorial flex h-12 items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-[#5C554E] hover:text-[#171513] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to collection
          </button>
          <span className="hidden sm:inline font-mono text-[0.68rem] uppercase tracking-[0.1em] text-[#847C72]">
            {product.category.replace('-', ' ')} / {product.name}
          </span>
        </div>
      </div>

      {/* Main Split Grid */}
      <section className="container-editorial py-10 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              <ProductGallery
                product={product}
                activeColor={resolved.color}
                onSelectColor={(colorId) => handleVariantChange({ colorId })}
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-2.5">
              <p className="eyebrow">{product.originOrSeries}</p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] font-normal leading-[1.06] text-[#171513]">
                {product.name}
              </h1>
              <p className="text-[0.95rem] text-[#5C554E]">{product.subtitle}</p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-[#171513]/10 pb-5">
                <div className="flex items-baseline gap-2.5 font-tabular">
                  <span className="font-mono text-[1.45rem] font-medium text-[#171513]">
                    {formatCurrency(resolved.unitPrice)}
                  </span>
                  {resolved.compareAtPrice && (
                    <span className="font-mono text-[0.95rem] text-[#9A9186] line-through">
                      {formatCurrency(resolved.compareAtPrice)}
                    </span>
                  )}
                </div>
                <RatingStars rating={product.rating} count={product.reviewCount} />
              </div>
            </div>

            <p className="text-[0.93rem] leading-[1.7] text-[#4A433C]">
              {product.longDescription}
            </p>

            {product.tastingNotes && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[0.66rem] uppercase tracking-[0.1em] text-[#847C72] mr-1">
                  Cupping Notes:
                </span>
                {product.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="rounded-full border border-[#171513]/12 bg-[#EFEAE1] px-3 py-1 text-[0.76rem] text-[#2B2723]"
                  >
                    {note}
                  </span>
                ))}
              </div>
            )}

            <VariantSelector
              product={product}
              selection={selection}
              resolved={resolved}
              onChange={handleVariantChange}
            />

            <PurchaseOptions
              product={product}
              resolved={resolved}
              purchaseType={purchaseType}
              onPurchaseTypeChange={setPurchaseType}
              cadence={cadence}
              onCadenceChange={setCadence}
              quantity={quantity}
              onQuantityChange={setQuantity}
              onAddToCart={handleAddToCart}
              isSaved={isSaved(product.id)}
              onToggleSave={() => toggleSaved(product.id, product.name)}
            />

            {/* Trust strip */}
            <div className="grid grid-cols-3 gap-3 border-y border-[#171513]/10 py-4 text-center sm:text-left">
              {[
                { icon: Truck, label: 'Free shipping $75+' },
                { icon: ShieldCheck, label: 'Quality guaranteed' },
                { icon: RotateCcw, label: '30-day returns' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col sm:flex-row items-center gap-2 text-[0.74rem] text-[#5C554E]">
                  <Icon className="h-4 w-4 text-[#B4532A] shrink-0" />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            {(product.category === 'single-origin' || product.category === 'bundles') && (
              <BrewRatioGuide availableGrams={resolved.weight.grams} />
            )}

            <TastingAndSpecs product={product} />
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-t border-[#171513]/8 bg-[#EFEAE1]/45 py-14 md:py-20">
        <div className="container-editorial">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Community Notes</p>
              <h2 className="mt-1 font-display text-3xl text-[#171513]">
                Verified brewer reviews
              </h2>
            </div>
            <RatingStars rating={product.rating} count={product.reviewCount} />
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {productReviews.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-[4px] border border-[#171513]/10 bg-[#F7F4EF] p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <RatingStars rating={review.rating} compact />
                    <span className="font-mono text-[0.66rem] text-[#847C72]">{review.date}</span>
                  </div>
                  <h3 className="font-medium text-[#171513]">{review.title}</h3>
                  <p className="text-[0.85rem] leading-relaxed text-[#5C554E]">{review.body}</p>
                </div>
                <div className="mt-5 pt-3 border-t border-[#171513]/8 text-[0.74rem]">
                  <p className="font-medium text-[#171513]">
                    {review.author}{' '}
                    <span className="font-normal text-[#847C72]">· {review.location}</span>
                  </p>
                  <p className="mt-0.5 font-mono text-[0.64rem] text-[#847C72]">
                    Verified: {review.verifiedVariant}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pair With */}
      {pairings.length > 0 && (
        <section className="container-editorial py-16 md:py-20">
          <div className="mb-8">
            <p className="eyebrow">Complete Your Bar</p>
            <h2 className="mt-1 font-display text-3xl text-[#171513]">
              Thoughtfully paired with
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {pairings.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
