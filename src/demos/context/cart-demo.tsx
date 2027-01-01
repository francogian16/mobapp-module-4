import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body, Button, Code, Stage } from '@/components/ui';
import { CartProvider, useCart, type Action } from '@/context/CartContext';

const menu = ['Iced coffee', 'Pandesal'];

export function CartDemo() {
  return (
    <CartProvider>
      <Shop />
    </CartProvider>
  );
}

function Shop() {
  const { items, dispatch } = useCart();
  const [last, setLast] = useState<Action>();
  const [nextId, setNextId] = useState(1);
  const send = (action: Action) => {
    setLast(action);
    dispatch(action);
  };
  const add = (name: string) => {
    send({ type: 'add', item: { id: String(nextId), name } });
    setNextId(nextId + 1);
  };
  return (
    <>
      <View style={styles.row}>
        {menu.map((name) => (
          <Button key={name} label={`Add ${name}`} style={styles.fill} onPress={() => add(name)} />
        ))}
      </View>
      <Stage style={{ gap: 8 }}>
        <CartBadge />
        {items.map((item) => (
          <View key={item.id} style={styles.row}>
            <Body style={styles.fill}>{item.name}</Body>
            <Button label="Remove" kind="secondary" onPress={() => send({ type: 'remove', id: item.id })} />
          </View>
        ))}
      </Stage>
      <Button label="Clear the cart" kind="secondary" disabled={items.length === 0} onPress={() => send({ type: 'clear' })} />
      <Code>{last ? `dispatch(${JSON.stringify(last, null, 2)})` : '// the last action shows here'}</Code>
    </>
  );
}

/** Another component that reads the same cart. */
function CartBadge() {
  const { items } = useCart();
  return <Body style={{ fontWeight: '700' }}>In the cart: {items.length}</Body>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  fill: { flex: 1 },
});
