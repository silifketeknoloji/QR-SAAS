export interface CartItem {
  productId: string;
  variantId?: string;
  name: string;
  variantName?: string;
  price: number;
  quantity: number;
  note?: string;
  imageUrl?: string;
}

export type CartAction =
  | { type: 'ADD'; item: CartItem }
  | { type: 'REMOVE'; productId: string; variantId?: string }
  | { type: 'UPDATE_QTY'; productId: string; variantId?: string; quantity: number }
  | { type: 'UPDATE_NOTE'; productId: string; variantId?: string; note: string }
  | { type: 'CLEAR' }
  | { type: 'LOAD'; items: CartItem[] };

export interface CartState {
  items: CartItem[];
  sessionId: string;
}
