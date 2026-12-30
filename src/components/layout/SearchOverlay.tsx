import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '@/data';
import { useBodyScrollLock, useEscapeKey } from '@/hooks/useKeyShortcuts';
import { formatCurrency } from '@/utils/format';
import { getStartingPrice } from '@/utils/variants';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onSelectProduct: (slug: string) => void;
}

export const SearchOverlay = ({ open, onClose, onSelectProduct }: SearchOverlayProps) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEscapeKey(open, onClose);
  useBodyScrollLock(open);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter((product) => {
      const hay = [
        product.name,
        product.subtitle,
        product.originOrSeries,
        product.category,
        ...(product.tastingNotes ?? []),
        product.process ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#171513]/45 backdrop-blur-[3px] px-4 pt-[10vh] animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search Kōro catalog"
    >
      <div
        className="w-full max-w-2xl overflow-hidden rounded-[4px] border border-[#171513]/15 bg-[#F7F4EF] shadow-[0_28px_80px_rgba(23,21,19,0.28)] animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#171513]/10 bg-white px-5 py-4">
          <Search className="h-4.5 w-4.5 text-[#847C72] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search origins, tasting notes (peach, bergamot), kettles, grinders..."
            className="w-full bg-transparent text-[0.95rem] text-[#171513] placeholder:text-[#8C847A] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[0.72rem] font-mono uppercase text-[#6B645C] hover:text-[#171513] cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded p-1 text-[#6B645C] hover:bg-[#EFEAE1] hover:text-[#171513] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          <div className="px-2 pb-2 pt-1 flex items-center justify-between">
            <span className="eyebrow">
              {query.trim() ? `${results.length} matching release${results.length === 1 ? '' : 's'}` : 'Popular releases'}
            </span>
            <span className="font-mono text-[0.65rem] text-[#8C847A]">ESC to close</span>
          </div>

          {results.length === 0 ? (
            <div className="px-4 py-12 text-center">
              <p className="font-display text-2xl text-[#171513]">No lots found for &ldquo;{query}&rdquo;</p>
              <p className="mt-1.5 text-[0.85rem] text-[#6B645C]">
                Try searching &ldquo;Ethiopia&rdquo;, &ldquo;kettle&rdquo;, &ldquo;ceramic&rdquo;, or &ldquo;blackcurrant&rdquo;.
              </p>
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((product) => (
                <li key={product.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product.slug);
                      onClose();
                    }}
                    className="group flex w-full items-center gap-4 rounded-[3px] p-2.5 text-left transition-colors hover:bg-[#EFEAE1] cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.imageAlt}
                      className="h-14 w-12 shrink-0 rounded-[2px] object-cover bg-[#EFEAE1]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[0.9rem] font-medium text-[#171513]">
                        {product.name}
                      </p>
                      <p className="truncate text-[0.76rem] text-[#6B645C]">
                        {product.originOrSeries} · {product.colors.length} finishes
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[0.8rem] font-tabular text-[#171513]">
                        from {formatCurrency(getStartingPrice(product), false)}
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-[#847C72] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B4532A]" />
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2 border-t border-[#171513]/8 bg-[#EFEAE1]/60 px-5 py-3">
          <span className="text-[0.7rem] text-[#6B645C]">Quick filters:</span>
          {['Ethiopia', 'Kettle', 'Grinder', 'Hasami', 'Tasting Flight'].map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="rounded-[2px] border border-[#171513]/12 bg-white px-2 py-0.5 text-[0.7rem] text-[#4A433C] hover:border-[#B4532A] hover:text-[#B4532A] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
