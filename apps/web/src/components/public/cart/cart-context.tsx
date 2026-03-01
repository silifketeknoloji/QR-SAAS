'use client';

import { createContext, useContext, useReducer, useEffect, useCallback, useMemo } from 'react';
import type { CartItem, CartAction, CartState } from './cart-types';

function getCartKey(slug: string) {
  return `qrmenu_cart_${slug}`;
}

function getSessionId(slug: string): string {
  const key = `qrmenu_session_${slug}`;
  if (typeof window === 'undefined') return '';
  let id = localStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(key, id);
  }
  return id;
}

function itemKey(productId: string, variantId?: string) {
  return variantId ? `${productId}:${variantId}` : productId;
}

function cartReducer(state: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'ADD': {
      const key = itemKey(action.item.productId, action.item.variantId);
      const existing = state.findIndex(
        (i) => itemKey(i.productId, i.variantId) === key,
      );
      if (existing >= 0) {
        const updated = [...state];
        const current = updated[existing]!;
        updated[existing] = {
          ...current,
          quantity: current.quantity + action.item.quantity,
        };
        return updated;
      }
      return [...state, action.item];
    }
    case 'REMOVE': {
      const key = itemKey(action.productId, action.variantId);
      return state.filter((i) => itemKey(i.productId, i.variantId) !== key);
    }
    case 'UPDATE_QTY': {
      const key = itemKey(action.productId, action.variantId);
      if (action.quantity <= 0) {
        return state.filter((i) => itemKey(i.productId, i.variantId) !== key);
      }
      return state.map((i) =>
        itemKey(i.productId, i.variantId) === key
          ? { ...i, quantity: action.quantity }
          : i,
      );
    }
    case 'UPDATE_NOTE': {
      const key = itemKey(action.productId, action.variantId);
      return state.map((i) =>
        itemKey(i.productId, i.variantId) === key
          ? { ...i, note: action.note }
          : i,
      );
    }
    case 'CLEAR':
      return [];
    case 'LOAD':
      return action.items;
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  sessionId: string;
  totalAmount: number;
  totalItems: number;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  updateNote: (productId: string, note: string, variantId?: string) => void;
  clearCart: () => void;
  dispatch: React.Dispatch<CartAction>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const sessionId = useMemo(() => getSessionId(slug), [slug]);

  // Mount'ta localStorage'dan yukle
  useEffect(() => {
    try {
      const stored = localStorage.getItem(getCartKey(slug));
      if (stored) {
        dispatch({ type: 'LOAD', items: JSON.parse(stored) });
      }
    } catch {}
  }, [slug]);

  // Degisiklikte localStorage'a yaz
  useEffect(() => {
    try {
      localStorage.setItem(getCartKey(slug), JSON.stringify(items));
    } catch {}
  }, [items, slug]);

  const totalAmount = useMemo(
    () => items.reduce((sum, i) => sum + i.price * i.quantity, 0),
    [items],
  );
  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items],
  );

  const addItem = useCallback((item: CartItem) => {
    dispatch({ type: 'ADD', item });
  }, []);

  const removeItem = useCallback((productId: string, variantId?: string) => {
    dispatch({ type: 'REMOVE', productId, variantId });
  }, []);

  const updateQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      dispatch({ type: 'UPDATE_QTY', productId, variantId, quantity });
    },
    [],
  );

  const updateNote = useCallback(
    (productId: string, note: string, variantId?: string) => {
      dispatch({ type: 'UPDATE_NOTE', productId, variantId, note });
    },
    [],
  );

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  return (
    <CartContext.Provider
      value={{
        items,
        sessionId,
        totalAmount,
        totalItems,
        addItem,
        removeItem,
        updateQuantity,
        updateNote,
        clearCart,
        dispatch,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
