import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';

export type Item = { id: string; name: string };
export type Action = { type: 'add'; item: Item } | { type: 'remove'; id: string } | { type: 'clear' };

/** A pure function: same input, same output. Every change to the cart goes through it. */
export function cartReducer(items: Item[], action: Action): Item[] {
  switch (action.type) {
    case 'add':
      return [...items, action.item];
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
  }
}

type CartValue = { items: Item[]; dispatch: Dispatch<Action> };
const CartContext = createContext<CartValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  return <CartContext value={{ items, dispatch }}>{children}</CartContext>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart needs a CartProvider');
  return value;
}
