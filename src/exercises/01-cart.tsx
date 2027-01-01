/**
 * EXERCISE 1: Cart context (Lesson 1)
 * Follow the TODOs, save, and look at the preview in the app.
 * Check your work in the terminal: npm run check -- 01
 */
import { createContext, useContext, type Dispatch, type ReactNode } from 'react';

export type Product = { id: string; name: string };
export type CartItem = Product & { qty: number };
export type Action = { type: 'add'; product: Product } | { type: 'remove'; id: string } | { type: 'clear' };

export function cartReducer(items: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    // TODO 1: 'add' puts the product in the cart with qty 1. If it is already
    //         there, raise its qty by 1 instead. Return a new array, no push.
    // TODO 2: 'remove' takes out the item with action.id.
    // TODO 3: 'clear' empties the cart.
    default:
      return items;
  }
}

type CartValue = { items: CartItem[]; dispatch: Dispatch<Action> };
const CartContext = createContext<CartValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  // TODO 4: get items and dispatch from useReducer, and share the real ones.
  return <CartContext value={{ items: [], dispatch: () => {} }}>{children}</CartContext>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  // TODO 5: throw new Error('useCart needs a CartProvider') when there is no value.
  return value!;
}
