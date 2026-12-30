import { useMemo, useState } from 'react';
import { CatalogToolbar } from './CatalogToolbar';
import type { SortKey } from './CatalogToolbar';
import { ProductCard } from './ProductCard';
import { PRODUCTS } from '@/data';
import { useWishlist } from '@/context/WishlistContext';
import type { ProductCategory } from '@/types/product';
import { getStartingPrice } from '@/utils/variants';

interface ProductGridProps {
  activeCategory: ProductCategory | 'all';
  onCategoryChange: (cat: ProductCategory | 'all') => void;
  onOpenProduct: (slug: string) => void;
}

export const ProductGrid = ({
  activeCategory,
  onCategoryChange,
  onOpenProduct,
}: ProductGridProps) => {
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [onlySaved, setOnlySaved] = useState(false);
  const { savedIds } = useWishlist();

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((product) => {
      if (onlySaved) return savedIds.includes(product.id);
      if (activeCategory === 'all') return true;
      return product.category === activeCategory;
    });

    const sorted = [...base];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
        break;
      case 'price-desc':
        sorted.sort((a, b) => getStartingPrice(b) - getStartingPrice(a));
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
        break;
    }
    return sorted;
  }, [activeCategory, onlySaved, savedIds, sortBy]);

  return (
    <section id="collection" className="py-16 md:py-24 scroll-mt-20">
      <div className="container-editorial">
        <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Current Catalog</p>
            <h2 className="mt-1.5 font-display text-[clamp(2.2rem,4vw,3.3rem)] font-normal leading-tight text-[#171513]">
              Seasonal lots &amp; instruments
            </h2>
          </div>
          <p className="max-w-md text-[0.9rem] text-[#5C554E] leading-relaxed">
            Select finish swatches inline or open any release to customize size, color,
            net weight, and recurring roast cadence.
          </p>
        </div>

        <CatalogToolbar
          activeCategory={activeCategory}
          onCategoryChange={onCategoryChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onlySaved={onlySaved}
          onToggleOnlySaved={() => setOnlySaved((prev) => !prev)}
          savedCount={savedIds.length}
          visibleCount={filteredProducts.length}
        />

        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center">
            <p className="font-display text-3xl text-[#171513]">
              {onlySaved ? 'No saved releases yet' : 'No products in this filter'}
            </p>
            <p className="mt-2 text-[0.9rem] text-[#6B645C]">
              {onlySaved
                ? 'Tap the heart icon on any coffee lot or brewing tool to curate your wishlist.'
                : 'Reset filters to browse the full Kōro lineup.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setOnlySaved(false);
                onCategoryChange('all');
              }}
              className="mt-6 koro-btn-secondary"
            >
              Show All Releases
            </button>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
