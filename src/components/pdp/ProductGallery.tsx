import { useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { ColorOption, Product } from '@/types/product';
import { PillBadge } from '@/components/ui/BrandPrimitives';
import { useEscapeKey } from '@/hooks/useKeyShortcuts';

interface ProductGalleryProps {
  product: Product;
  activeColor: ColorOption;
  onSelectColor: (colorId: string) => void;
}

export const ProductGallery = ({
  product,
  activeColor,
  onSelectColor,
}: ProductGalleryProps) => {
  const [zoomOpen, setZoomOpen] = useState(false);
  useEscapeKey(zoomOpen, () => setZoomOpen(false));

  return (
    <div className="space-y-3.5">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] bg-[#EFEAE1] group">
        <img
          src={product.image}
          alt={product.imageAlt}
          style={{ filter: activeColor.previewFilter ?? 'none' }}
          className="h-full w-full object-cover object-center transition-all duration-500"
        />

        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          {product.badge && <PillBadge tone="dark">{product.badge}</PillBadge>}
          <PillBadge tone="neutral">
            <span
              className="h-2.5 w-2.5 rounded-full border border-[#171513]/25"
              style={{ backgroundColor: activeColor.hex }}
            />
            {activeColor.label}
          </PillBadge>
        </div>

        <button
          type="button"
          onClick={() => setZoomOpen(true)}
          aria-label="Inspect full studio photo"
          className="absolute bottom-4 right-4 flex items-center gap-1.5 rounded-[2px] border border-[#171513]/15 bg-[#F7F4EF]/88 backdrop-blur-sm px-2.5 py-1.5 font-mono text-[0.66rem] uppercase tracking-[0.08em] text-[#171513] opacity-90 hover:opacity-100 hover:bg-white cursor-pointer transition-all"
        >
          <Maximize2 className="h-3.5 w-3.5" />
          Zoom
        </button>
      </div>

      {/* Finish Preview Thumbnails */}
      <div className="grid grid-cols-4 gap-2.5">
        {product.colors.map((color) => {
          const active = color.id === activeColor.id;
          return (
            <button
              key={color.id}
              type="button"
              onClick={() => onSelectColor(color.id)}
              className={`group relative aspect-[3/4] overflow-hidden rounded-[3px] border bg-[#EFEAE1] transition-all cursor-pointer ${
                active
                  ? 'border-[#171513] ring-1 ring-[#171513]'
                  : 'border-[#171513]/12 opacity-75 hover:opacity-100'
              }`}
              aria-label={`Preview ${color.label}`}
            >
              <img
                src={product.image}
                alt={`${product.name} in ${color.label}`}
                style={{ filter: color.previewFilter ?? 'none' }}
                className="h-full w-full object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-[#171513]/68 px-1.5 py-1 text-[0.6rem] font-mono text-[#F7F4EF] truncate">
                {color.label.split(' ')[0]}
              </span>
            </button>
          );
        })}
      </div>

      <p className="font-mono text-[0.68rem] text-[#847C72]">
        {product.galleryCaption} · {product.harvestOrEdition}
      </p>

      {/* Lightbox Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171513]/82 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setZoomOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] max-w-2xl" onClick={(e) => e.stopPropagation()}>
            <img
              src={product.image}
              alt={product.imageAlt}
              style={{ filter: activeColor.previewFilter ?? 'none' }}
              className="max-h-[85vh] w-auto rounded-[4px] object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom preview"
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F7F4EF] text-[#171513] hover:bg-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
