import { useEffect, useState } from 'react';
import { Heart, Menu, Package, Search, ShoppingBag, X } from 'lucide-react';
import { BrandLogo } from '@/components/ui/BrandPrimitives';
import { useCart } from '@/context/CartContext';
import { useCheckout } from '@/context/CheckoutContext';
import { useWishlist } from '@/context/WishlistContext';
import type { ProductCategory } from '@/types/product';

interface HeaderProps {
  activeView: string;
  onNavigate: (path: string) => void;
  onSelectCategory: (cat: ProductCategory | 'all') => void;
  onOpenSearch: () => void;
}

export const Header = ({
  activeView,
  onNavigate,
  onSelectCategory,
  onOpenSearch,
}: HeaderProps) => {
  const { totals, openDrawer } = useCart();
  const { savedIds } = useWishlist();
  const { orders } = useCheckout();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpToCategory = (cat: ProductCategory | 'all') => {
    setMobileMenuOpen(false);
    onSelectCategory(cat);
    if (activeView !== 'home') {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const jumpToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (activeView !== 'home') {
      onNavigate('/');
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#F7F4EF]/92 backdrop-blur-md border-b border-[#171513]/10 shadow-[0_4px_24px_rgba(23,21,19,0.04)]'
          : 'bg-[#F7F4EF]/80 backdrop-blur-sm border-b border-[#171513]/8'
      }`}
    >
      <div className="container-editorial flex h-[68px] items-center justify-between gap-4">
        {/* Left: Mobile toggle + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-1.5 text-[#171513] hover:text-[#B4532A] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="cursor-pointer focus-visible:outline-offset-4"
            aria-label="Kōro Roasters home"
          >
            <BrandLogo />
          </button>
        </div>

        {/* Center: Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {[
            { label: 'Shop All', action: () => jumpToCategory('all') },
            { label: 'Single Origin', action: () => jumpToCategory('single-origin') },
            { label: 'Hardware', action: () => jumpToCategory('hardware') },
            { label: 'Ceramicware', action: () => jumpToCategory('ceramicware') },
            { label: 'Tasting Matrix', action: () => jumpToSection('tasting-matrix') },
            { label: 'Journal', action: () => jumpToSection('journal') },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="text-[0.76rem] font-medium uppercase tracking-[0.11em] text-[#4A433C] hover:text-[#171513] transition-colors cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#B4532A] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-full border border-transparent sm:border-[#171513]/12 sm:bg-white/60 sm:px-3 sm:py-1.5 p-2 text-[#171513] hover:border-[#171513]/30 hover:bg-white transition-all cursor-pointer"
            aria-label="Search products"
          >
            <Search className="h-4 w-4 text-[#4A433C]" />
            <span className="hidden sm:inline text-[0.75rem] text-[#6B645C]">Search</span>
            <kbd className="hidden md:inline-block rounded bg-[#EFEAE1] px-1.5 py-0.5 font-mono text-[0.62rem] text-[#6B645C]">
              ⌘K
            </kbd>
          </button>

          {orders.length > 0 && (
            <button
              type="button"
              onClick={() => onNavigate('/orders')}
              aria-label="View order history"
              title="Order history"
              className="relative p-2 text-[#4A433C] hover:text-[#171513] transition-colors cursor-pointer"
            >
              <Package className="h-4 w-4" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-[#3E6045]" />
            </button>
          )}

          <button
            type="button"
            onClick={() => jumpToCategory('all')}
            aria-label={`${savedIds.length} saved items`}
            title="Saved items"
            className="relative p-2 text-[#4A433C] hover:text-[#171513] transition-colors cursor-pointer hidden sm:inline-flex"
          >
            <Heart
              className="h-4 w-4"
              fill={savedIds.length > 0 ? '#B4532A' : 'none'}
              stroke={savedIds.length > 0 ? '#B4532A' : 'currentColor'}
            />
            {savedIds.length > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#EFEAE1] px-1 font-mono text-[0.6rem] font-medium text-[#171513] border border-[#171513]/15">
                {savedIds.length}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open shopping bag with ${totals.itemCount} items`}
            className="inline-flex items-center gap-2 rounded-[2px] bg-[#171513] px-3.5 py-2 text-[#F7F4EF] hover:bg-[#B4532A] transition-colors cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="font-mono text-[0.74rem] font-medium font-tabular">
              {totals.itemCount}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden animate-fade-in border-t border-[#171513]/10 bg-[#F7F4EF] px-5 py-4 shadow-md">
          <div className="flex flex-col divide-y divide-[#171513]/8">
            {[
              { label: 'Shop All Releases', action: () => jumpToCategory('all') },
              { label: 'Single-Origin Coffee', action: () => jumpToCategory('single-origin') },
              { label: 'Precision Hardware', action: () => jumpToCategory('hardware') },
              { label: 'Hasami Ceramicware', action: () => jumpToCategory('ceramicware') },
              { label: 'Tasting Flight Sets', action: () => jumpToCategory('bundles') },
              { label: 'Tasting Matrix', action: () => jumpToSection('tasting-matrix') },
              { label: 'Brew Journal', action: () => jumpToSection('journal') },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="py-3 text-left text-[0.82rem] font-medium uppercase tracking-[0.12em] text-[#171513] hover:text-[#B4532A] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            {orders.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onNavigate('/orders');
                }}
                className="py-3 text-left text-[0.82rem] font-medium uppercase tracking-[0.12em] text-[#3E6045] cursor-pointer"
              >
                Orders ({orders.length})
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
