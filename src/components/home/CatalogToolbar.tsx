import { ArrowUpDown, Heart, SlidersHorizontal } from 'lucide-react';
import { CATEGORY_TABS } from '@/data/store';
import type { ProductCategory } from '@/types/product';

export type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating';

interface CatalogToolbarProps {
  activeCategory: ProductCategory | 'all';
  onCategoryChange: (cat: ProductCategory | 'all') => void;
  sortBy: SortKey;
  onSortChange: (sort: SortKey) => void;
  onlySaved: boolean;
  onToggleOnlySaved: () => void;
  savedCount: number;
  visibleCount: number;
}

export const CatalogToolbar = ({
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  onlySaved,
  onToggleOnlySaved,
  savedCount,
  visibleCount,
}: CatalogToolbarProps) => (
  <div className="flex flex-col gap-4 border-b border-[#171513]/12 pb-5 md:flex-row md:items-end md:justify-between">
    {/* Category Tabs */}
    <div
      className="flex flex-wrap items-center gap-1.5 sm:gap-2"
      role="tablist"
      aria-label="Filter catalog by category"
    >
      {CATEGORY_TABS.map((tab) => {
        const isActive = activeCategory === tab.id && !onlySaved;
        return (
          <button
            key={tab.id}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => {
              if (onlySaved) onToggleOnlySaved();
              onCategoryChange(tab.id);
            }}
            className={`rounded-[2px] px-3.5 py-2 text-[0.74rem] font-medium uppercase tracking-[0.1em] transition-all cursor-pointer border ${
              isActive
                ? 'bg-[#171513] border-[#171513] text-[#F7F4EF]'
                : 'bg-transparent border-transparent text-[#5C554E] hover:border-[#171513]/18 hover:text-[#171513]'
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>

    {/* Right controls */}
    <div className="flex flex-wrap items-center gap-3">
      <span className="font-mono text-[0.7rem] uppercase tracking-[0.08em] text-[#847C72] hidden sm:inline">
        {visibleCount} release{visibleCount === 1 ? '' : 's'}
      </span>

      <button
        type="button"
        onClick={onToggleOnlySaved}
        className={`inline-flex items-center gap-1.5 rounded-[2px] border px-3 py-1.5 text-[0.72rem] font-medium transition-colors cursor-pointer ${
          onlySaved
            ? 'border-[#B4532A] bg-[#B4532A]/10 text-[#96421F]'
            : 'border-[#171513]/14 bg-white/60 text-[#4A433C] hover:border-[#171513]/30'
        }`}
      >
        <Heart
          className="h-3.5 w-3.5"
          fill={onlySaved || savedCount > 0 ? '#B4532A' : 'none'}
          stroke={onlySaved || savedCount > 0 ? '#B4532A' : 'currentColor'}
        />
        Saved ({savedCount})
      </button>

      <label className="inline-flex items-center gap-2 rounded-[2px] border border-[#171513]/14 bg-white/75 px-3 py-1.5 text-[0.76rem] text-[#4A433C]">
        {sortBy === 'featured' ? (
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#847C72]" />
        ) : (
          <ArrowUpDown className="h-3.5 w-3.5 text-[#847C72]" />
        )}
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value as SortKey)}
          aria-label="Sort products"
          className="bg-transparent text-[0.76rem] font-medium text-[#171513] focus:outline-none cursor-pointer"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="rating">Highest Rated</option>
        </select>
      </label>
    </div>
  </div>
);
