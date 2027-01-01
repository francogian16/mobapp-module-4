import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';

export type Product = { id: string; name: string };
export type CartItem = Product & { qty: number };
export type Action = { type: 'add'; product: Product } | { type: 'remove'; id: string } | { type: 'clear' };

export function cartReducer(items: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'add':
      return items.some((item) => item.id === action.product.id)
        ? items.map((item) => (item.id === action.product.id ? { ...item, qty: item.qty + 1 } : item))
        : [...items, { ...action.product, qty: 1 }];
    case 'remove':
      return items.filter((item) => item.id !== action.id);
    case 'clear':
      return [];
    default:
      return items;
  }
}

type CartValue = { items: CartItem[]; dispatch: Dispatch<Action> };
const CartContext = createContext<CartValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  return <CartContext value={{ items, dispatch }}>{children}</CartContext>;
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart needs a CartProvider');
  return value;
}
