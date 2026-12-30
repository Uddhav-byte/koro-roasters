import { useCallback, useState } from 'react';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { ToastViewport } from '@/components/layout/ToastViewport';
import { HeroSection } from '@/components/home/HeroSection';
import { ProductGrid } from '@/components/home/ProductGrid';
import { TastingMatrix } from '@/components/home/TastingMatrix';
import { CraftSection } from '@/components/home/CraftSection';
import { JournalSection } from '@/components/home/JournalSection';
import { ProductDetailPage } from '@/components/pdp/ProductDetailPage';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { CheckoutPage } from '@/components/checkout/CheckoutPage';
import { OrdersHistoryPage } from '@/components/checkout/OrdersHistoryPage';
import { getProductBySlug } from '@/data';
import { useHashRoute } from '@/hooks/useHashRoute';
import { useSearchShortcut } from '@/hooks/useKeyShortcuts';
import type { ProductCategory } from '@/types/product';

export const App = () => {
  const { route, navigate } = useHashRoute();
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = useCallback(() => setSearchOpen(true), []);
  useSearchShortcut(openSearch);

  const openProduct = useCallback(
    (slug: string) => navigate(`/product/${slug}`),
    [navigate],
  );

  const exploreCollection = useCallback(() => {
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const currentProduct =
    route.view === 'product' ? getProductBySlug(route.slug) : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-[#F7F4EF] text-[#171513]">
      <AnnouncementBar />
      <Header
        activeView={route.view}
        onNavigate={navigate}
        onSelectCategory={setActiveCategory}
        onOpenSearch={openSearch}
      />

      <main className="flex-1">
        {route.view === 'home' && (
          <>
            <HeroSection
              onExploreCollection={exploreCollection}
              onOpenFlagship={openProduct}
            />
            <ProductGrid
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
              onOpenProduct={openProduct}
            />
            <TastingMatrix onOpenProduct={openProduct} />
            <CraftSection />
            <JournalSection />
          </>
        )}

        {route.view === 'product' && (
          currentProduct ? (
            <ProductDetailPage
              product={currentProduct}
              onBack={() => navigate('/')}
              onOpenProduct={openProduct}
            />
          ) : (
            <div className="container-editorial py-24 text-center">
              <h1 className="font-display text-4xl">Release not found</h1>
              <p className="mt-2 text-[#6B645C]">
                This micro-lot may have rotated out of the seasonal lineup.
              </p>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="mt-6 koro-btn-primary"
              >
                Return to Collection
              </button>
            </div>
          )
        )}

        {route.view === 'checkout' && (
          <CheckoutPage
            onBackToStore={() => navigate('/')}
            onViewOrders={() => navigate('/orders')}
          />
        )}

        {route.view === 'orders' && (
          <OrdersHistoryPage onBackToStore={() => navigate('/')} />
        )}
      </main>

      <Footer onNavigate={navigate} onSelectCategory={setActiveCategory} />

      <CartDrawer
        onCheckout={() => navigate('/checkout')}
        onNavigateProduct={openProduct}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={openProduct}
      />

      <ToastViewport />
    </div>
  );
};

export default App;
