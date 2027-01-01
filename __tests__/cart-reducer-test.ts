import { cartReducer } from '../src/context/CartContext';

const coffee = { id: '1', name: 'Iced coffee' };
const bread = { id: '2', name: 'Pandesal' };

test('adds an item without changing the old array', () => {
  const before = [coffee];
  expect(cartReducer(before, { type: 'add', item: bread })).toEqual([coffee, bread]);
  expect(before).toEqual([coffee]);
});

test('removes only the item with that id', () => {
  expect(cartReducer([coffee, bread], { type: 'remove', id: '1' })).toEqual([bread]);
});

test('clears the cart', () => {
  expect(cartReducer([coffee, bread], { type: 'clear' })).toEqual([]);
});
