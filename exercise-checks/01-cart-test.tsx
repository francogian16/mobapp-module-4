import { render, screen, userEvent } from '@testing-library/react-native';
import { Pressable, Text } from 'react-native';

import { CartProvider, cartReducer, useCart } from '@exercises/01-cart';

const coffee = { id: 'coffee', name: 'Iced coffee' };
const bread = { id: 'bread', name: 'Pandesal' };

test('add puts a new product in the cart with qty 1', () => {
  expect(cartReducer([], { type: 'add', product: coffee })).toEqual([{ ...coffee, qty: 1 }]);
});

test('adding the same product raises its qty', () => {
  const items = [
    { ...coffee, qty: 1 },
    { ...bread, qty: 1 },
  ];
  expect(cartReducer(items, { type: 'add', product: coffee })).toEqual([
    { ...coffee, qty: 2 },
    { ...bread, qty: 1 },
  ]);
});

test('add does not change the old array', () => {
  const items = [{ ...coffee, qty: 1 }];
  expect(cartReducer(items, { type: 'add', product: coffee })).not.toBe(items);
  expect(items).toEqual([{ ...coffee, qty: 1 }]);
});

test('remove takes out only that product', () => {
  const items = [
    { ...coffee, qty: 2 },
    { ...bread, qty: 1 },
  ];
  expect(cartReducer(items, { type: 'remove', id: 'coffee' })).toEqual([{ ...bread, qty: 1 }]);
});

test('clear empties the cart', () => {
  expect(cartReducer([{ ...coffee, qty: 1 }], { type: 'clear' })).toEqual([]);
});

function AddButton() {
  const { dispatch } = useCart();
  return (
    <Pressable accessibilityRole="button" onPress={() => dispatch({ type: 'add', product: coffee })}>
      <Text>Add</Text>
    </Pressable>
  );
}

function Count() {
  return <Text>Products: {useCart().items.length}</Text>;
}

test('two components share one cart', async () => {
  const user = userEvent.setup();
  await render(
    <CartProvider>
      <AddButton />
      <Count />
    </CartProvider>,
  );
  await user.press(screen.getByRole('button', { name: 'Add' }));
  expect(screen.getByText('Products: 1')).toBeOnTheScreen();
});

test('useCart says what is missing when there is no provider', async () => {
  const quiet = jest.spyOn(console, 'error').mockImplementation(() => {});
  await expect(async () => render(<Count />)).rejects.toThrow('useCart needs a CartProvider');
  quiet.mockRestore();
});
