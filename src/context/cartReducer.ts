import type { CartItem, PromoCode } from '@/types/cart';

export interface CartState {
  items: CartItem[];
  appliedPromo: PromoCode | null;
  orderNote: string;
}

export type CartAction =
  | { type: 'ADD_ITEM'; item: CartItem }
  | { type: 'REMOVE_ITEM'; key: string }
  | { type: 'UPDATE_QUANTITY'; key: string; quantity: number }
  | { type: 'APPLY_PROMO'; promo: PromoCode }
  | { type: 'REMOVE_PROMO' }
  | { type: 'SET_ORDER_NOTE'; note: string }
  | { type: 'CLEAR_CART' }
  | { type: 'RESTORE_ITEM'; item: CartItem; index?: number };

export const initialCartState: CartState = {
  items: [],
  appliedPromo: null,
  orderNote: '',
};

export const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingIndex = state.items.findIndex((i) => i.key === action.item.key);
      if (existingIndex === -1) {
        return {
          ...state,
          items: [...state.items, action.item],
        };
      }
      const nextItems = [...state.items];
      const existing = nextItems[existingIndex];
      nextItems[existingIndex] = {
        ...existing,
        quantity: Math.min(20, existing.quantity + action.item.quantity),
      };
      return { ...state, items: nextItems };
    }

    case 'REMOVE_ITEM': {
      return {
        ...state,
        items: state.items.filter((i) => i.key !== action.key),
      };
    }

    case 'RESTORE_ITEM': {
      const exists = state.items.some((i) => i.key === action.item.key);
      if (exists) return state;
      const nextItems = [...state.items];
      const insertAt =
        action.index !== undefined ? Math.min(Math.max(0, action.index), nextItems.length) : nextItems.length;
      nextItems.splice(insertAt, 0, action.item);
      return { ...state, items: nextItems };
    }

    case 'UPDATE_QUANTITY': {
      const nextQty = Math.min(20, Math.max(0, Math.round(action.quantity)));
      if (nextQty <= 0) {
        return {
          ...state,
          items: state.items.filter((i) => i.key !== action.key),
        };
      }
      return {
        ...state,
        items: state.items.map((item) =>
          item.key === action.key ? { ...item, quantity: nextQty } : item,
        ),
      };
    }

    case 'APPLY_PROMO':
      return { ...state, appliedPromo: action.promo };

    case 'REMOVE_PROMO':
      return { ...state, appliedPromo: null };

    case 'SET_ORDER_NOTE':
      return { ...state, orderNote: action.note };

    case 'CLEAR_CART':
      return { ...initialCartState };

    default:
      return state;
  }
};
