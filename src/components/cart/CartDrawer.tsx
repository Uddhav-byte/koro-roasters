import { ArrowRight, ShoppingBag, X } from 'lucide-react';
import { CartLineItemRow, FreeShippingMeter } from './CartLineItem';
import { PromoAndTotals } from './PromoAndTotals';
import { useCart } from '@/context/CartContext';
import { useBodyScrollLock, useEscapeKey } from '@/hooks/useKeyShortcuts';

interface CartDrawerProps {
  onCheckout: () => void;
  onNavigateProduct: (slug: string) => void;
}

export const CartDrawer = ({ onCheckout, onNavigateProduct }: CartDrawerProps) => {
  const {
    items,
    totals,
    appliedPromo,
    orderNote,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    applyPromo,
    removePromo,
    setOrderNote,
  } = useCart();

  useEscapeKey(isDrawerOpen, closeDrawer);
  useBodyScrollLock(isDrawerOpen);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#171513]/45 backdrop-blur-[2px] animate-fade-in"
      onClick={closeDrawer}
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
    >
      <aside
        className="flex h-full w-full max-w-[440px] flex-col bg-[#F7F4EF] shadow-[var(--shadow-drawer)] animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#171513]/10 px-5 py-4 bg-white/70">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4.5 w-4.5 text-[#171513]" />
            <h2 className="font-display text-2xl leading-none text-[#171513]">Your Bag</h2>
            <span className="rounded-full bg-[#EFEAE1] px-2 py-0.5 font-mono text-[0.68rem] font-medium font-tabular text-[#5C554E]">
              {totals.itemCount}
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="rounded-full p-1.5 text-[#5C554E] hover:bg-[#EFEAE1] hover:text-[#171513] transition-colors cursor-pointer"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <FreeShippingMeter
          subtotal={totals.subtotal}
          amountRemaining={totals.amountToFreeShipping}
          progress={totals.freeShippingProgress}
          qualifies={totals.qualifiesForFreeShipping}
        />

        {/* Line items */}
        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#171513]/12 bg-[#EFEAE1]">
                <ShoppingBag className="h-5 w-5 text-[#847C72]" />
              </div>
              <p className="font-display text-2xl text-[#171513]">Your bag is empty</p>
              <p className="mt-1.5 max-w-[260px] text-[0.84rem] text-[#6B645C]">
                Explore single-origin micro-lots, Hasami stoneware, and precision brewing tools.
              </p>
              <button
                type="button"
                onClick={closeDrawer}
                className="mt-6 koro-btn-secondary"
              >
                Continue Exploring
              </button>
            </div>
          ) : (
            <>
              <div>
                {items.map((item) => (
                  <CartLineItemRow
                    key={item.key}
                    item={item}
                    onUpdateQuantity={updateQuantity}
                    onRemove={removeItem}
                    onNavigateProduct={(slug) => {
                      closeDrawer();
                      onNavigateProduct(slug);
                    }}
                  />
                ))}
              </div>

              {/* Optional Order Note */}
              <div className="py-4 border-t border-[#171513]/8">
                <label
                  htmlFor="cart-order-note"
                  className="block font-mono text-[0.64rem] uppercase tracking-[0.12em] text-[#6B645C] mb-1.5"
                >
                  Roastery or Gift Note (Optional)
                </label>
                <textarea
                  id="cart-order-note"
                  rows={2}
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Request grind dialing notes or a short card message..."
                  className="w-full resize-none rounded-[2px] border border-[#171513]/14 bg-white px-3 py-2 text-[0.8rem] text-[#171513] placeholder:text-[#9A9186] focus:outline-none focus:border-[#171513]"
                />
              </div>
            </>
          )}
        </div>

        {/* Footer totals + CTA */}
        {items.length > 0 && (
          <div className="border-t border-[#171513]/12 bg-white px-5 py-5 space-y-4">
            <PromoAndTotals
              totals={totals}
              appliedPromo={appliedPromo}
              onApplyPromo={applyPromo}
              onRemovePromo={removePromo}
              compact
            />

            <button
              type="button"
              onClick={() => {
                closeDrawer();
                onCheckout();
              }}
              className="koro-btn-primary w-full py-3.5"
            >
              Proceed to Checkout
              <ArrowRight className="h-4 w-4" />
            </button>

            <p className="text-center text-[0.7rem] text-[#847C72]">
              Taxes calculated at checkout · Encrypted demo checkout
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
