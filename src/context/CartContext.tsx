import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import type { ReactNode } from 'react';
import type { CartItem, CartTotals, PromoCode, PurchaseType, SubscriptionCadence } from '@/types/cart';
import type { Product, SelectedVariant } from '@/types/product';
import { calculateCartTotals, validatePromoCode } from '@/utils/pricing';
import { readStorage, writeStorage } from '@/utils/storage';
import { buildCartItemKey, resolveVariant } from '@/utils/variants';
import { cartReducer, initialCartState } from './cartReducer';
import type { CartState } from './cartReducer';
import { useToast } from '@/hooks/useToast';

const CART_STORAGE_KEY = 'koro.cart.v1';

export interface AddToCartPayload {
  product: Product;
  selection: SelectedVariant;
  quantity: number;
  purchaseType?: PurchaseType;
  cadence?: SubscriptionCadence;
  openDrawer?: boolean;
}

interface CartContextValue {
  items: CartItem[];
  appliedPromo: PromoCode | null;
  orderNote: string;
  totals: CartTotals;
  isDrawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  toggleDrawer: () => void;
  addItem: (payload: AddToCartPayload) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  applyPromo: (code: string) => { ok: boolean; error?: string };
  removePromo: () => void;
  setOrderNote: (note: string) => void;
  clearCart: () => void;
  getTotalsForShipping: (shippingMethodId: 'standard' | 'express' | 'overnight') => CartTotals;
}

const CartContext = createContext<CartContextValue | null>(null);

const loadInitialCart = (): CartState => {
  const saved = readStorage<CartState | null>(CART_STORAGE_KEY, null);
  if (saved && Array.isArray(saved.items)) {
    return {
      items: saved.items,
      appliedPromo: saved.appliedPromo ?? null,
      orderNote: typeof saved.orderNote === 'string' ? saved.orderNote : '',
    };
  }
  return initialCartState;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, undefined, loadInitialCart);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { pushToast } = useToast();

  useEffect(() => {
    writeStorage(CART_STORAGE_KEY, state);
  }, [state]);

  const totals = useMemo(
    () => calculateCartTotals(state.items, state.appliedPromo, 'standard'),
    [state.items, state.appliedPromo],
  );

  const getTotalsForShipping = useCallback(
    (shippingMethodId: 'standard' | 'express' | 'overnight') =>
      calculateCartTotals(state.items, state.appliedPromo, shippingMethodId),
    [state.items, state.appliedPromo],
  );

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => setIsDrawerOpen((prev) => !prev), []);

  const addItem = useCallback(
    ({
      product,
      selection,
      quantity,
      purchaseType = 'one-time',
      cadence,
      openDrawer: shouldOpen = true,
    }: AddToCartPayload) => {
      const resolved = resolveVariant(product, selection);
      if (resolved.stock === 'sold-out') {
        pushToast({
          title: 'Currently sold out',
          description: `${product.name} (${resolved.weight.label}) is awaiting the next roast allocation.`,
          tone: 'error',
        });
        return;
      }

      const isSub = purchaseType === 'subscription' && product.isSubscribable;
      const effectiveCadence = isSub ? cadence ?? 'every-4-weeks' : undefined;
      const effectivePrice = isSub
        ? Number((resolved.unitPrice * (1 - product.subscriptionDiscountRate)).toFixed(2))
        : resolved.unitPrice;

      const key = buildCartItemKey(
        product.id,
        resolved.color.id,
        resolved.size.id,
        resolved.weight.id,
        isSub ? 'subscription' : 'one-time',
        effectiveCadence,
      );

      dispatch({
        type: 'ADD_ITEM',
        item: {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          subtitle: product.subtitle,
          image: product.image,
          sku: resolved.sku,
          colorId: resolved.color.id,
          colorLabel: resolved.color.label,
          colorHex: resolved.color.hex,
          sizeId: resolved.size.id,
          sizeLabel: resolved.size.label,
          weightId: resolved.weight.id,
          weightLabel: resolved.weight.label,
          weightGrams: resolved.weight.grams,
          purchaseType: isSub ? 'subscription' : 'one-time',
          cadence: effectiveCadence,
          baseUnitPrice: resolved.unitPrice,
          unitPrice: effectivePrice,
          quantity: Math.max(1, Math.min(20, quantity)),
        },
      });

      if (shouldOpen) {
        setIsDrawerOpen(true);
      } else {
        pushToast({
          title: 'Added to bag',
          description: `${product.name} · ${resolved.color.label} · ${resolved.weight.label}`,
          tone: 'success',
          actionLabel: 'View bag',
          onAction: () => setIsDrawerOpen(true),
        });
      }
    },
    [pushToast],
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', key, quantity });
  }, []);

  const removeItem = useCallback(
    (key: string) => {
      const idx = state.items.findIndex((i) => i.key === key);
      const removed = idx >= 0 ? state.items[idx] : undefined;
      dispatch({ type: 'REMOVE_ITEM', key });
      if (removed) {
        pushToast({
          title: 'Removed from bag',
          description: `${removed.name} (${removed.weightLabel})`,
          actionLabel: 'Undo',
          onAction: () => dispatch({ type: 'RESTORE_ITEM', item: removed, index: idx }),
        });
      }
    },
    [pushToast, state.items],
  );

  const applyPromo = useCallback(
    (rawCode: string): { ok: boolean; error?: string } => {
      const { promo, error } = validatePromoCode(rawCode, totals.subtotal);
      if (!promo || error) {
        return { ok: false, error: error ?? 'Invalid promo code.' };
      }
      dispatch({ type: 'APPLY_PROMO', promo });
      pushToast({
        title: `Code ${promo.code} applied`,
        description: promo.description,
        tone: 'success',
      });
      return { ok: true };
    },
    [pushToast, totals.subtotal],
  );

  const removePromo = useCallback(() => {
    dispatch({ type: 'REMOVE_PROMO' });
  }, []);

  const setOrderNote = useCallback((note: string) => {
    dispatch({ type: 'SET_ORDER_NOTE', note });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      appliedPromo: state.appliedPromo,
      orderNote: state.orderNote,
      totals,
      isDrawerOpen,
      openDrawer,
      closeDrawer,
      toggleDrawer,
      addItem,
      updateQuantity,
      removeItem,
      applyPromo,
      removePromo,
      setOrderNote,
      clearCart,
      getTotalsForShipping,
    }),
    [
      addItem,
      applyPromo,
      clearCart,
      closeDrawer,
      getTotalsForShipping,
      isDrawerOpen,
      openDrawer,
      removeItem,
      removePromo,
      setOrderNote,
      state.appliedPromo,
      state.items,
      state.orderNote,
      toggleDrawer,
      totals,
      updateQuantity,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
