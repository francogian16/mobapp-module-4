import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Body, Button, Options, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';

const AppContext = createContext({ theme: 'light', cart: 0 });
const ThemeOnly = createContext('light');
const CartOnly = createContext(0);

export function Rerenders() {
  const [way, setWay] = useState<'One big context' | 'Split by topic'>('One big context');
  return (
    <>
      <Options label="Contexts" options={['One big context', 'Split by topic']} value={way} onChange={setWay} />
      {/* The key starts the counters again when you switch. */}
      <Example key={way} split={way === 'Split by topic'} />
    </>
  );
}

function Example({ split }: { split: boolean }) {
  const [theme, setTheme] = useState('light');
  const [cart, setCart] = useState(0);
  return (
    <>
      <AppContext value={{ theme, cart }}>
        <ThemeOnly value={theme}>
          <CartOnly value={cart}>
            <Stage>
              {split ? <SplitTheme /> : <BigTheme />}
              {split ? <SplitCart /> : <BigCart />}
            </Stage>
          </CartOnly>
        </ThemeOnly>
      </AppContext>
      <View style={styles.row}>
        <Button label="Change theme" style={styles.fill} onPress={() => setTheme(theme === 'light' ? 'dark' : 'light')} />
        <Button label="Add to cart" style={styles.fill} onPress={() => setCart(cart + 1)} />
      </View>
    </>
  );
}

function BigTheme() {
  const { theme } = useContext(AppContext);
  return <Row name="ThemeLabel" value={theme} counter={useRenderCounter()} />;
}
function BigCart() {
  const { cart } = useContext(AppContext);
  return <Row name="CartLabel" value={String(cart)} counter={useRenderCounter()} />;
}
function SplitTheme() {
  return <Row name="ThemeLabel" value={useContext(ThemeOnly)} counter={useRenderCounter()} />;
}
function SplitCart() {
  return <Row name="CartLabel" value={String(useContext(CartOnly))} counter={useRenderCounter()} />;
}

type Counter = ReturnType<typeof createCounter>;

/** Counts outside React state, so counting does not cause another render of the reader. */
function createCounter() {
  let count = 0;
  let notify = () => {};
  return {
    add: () => {
      count += 1;
      notify();
    },
    get: () => count,
    subscribe: (listener: () => void) => {
      notify = listener;
      return () => {};
    },
  };
}

function useRenderCounter() {
  const [counter] = useState(createCounter);
  // No dependency array: runs after every render of the component that calls it.
  useEffect(() => counter.add());
  return counter;
}

function Row({ name, value, counter }: { name: string; value: string; counter: Counter }) {
  return (
    <View style={styles.line}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.value}>{value}</Text>
      <Count name={name} counter={counter} />
    </View>
  );
}

function Count({ name, counter }: { name: string; counter: Counter }) {
  const count = useSyncExternalStore(counter.subscribe, counter.get, counter.get);
  return <Body accessibilityLabel={`${name} renders: ${count}`}>{`renders: ${count}`}</Body>;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', gap: 12 },
  fill: { flex: 1 },
  line: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 6 },
  name: { flex: 1, fontSize: 16, fontWeight: '700', color: colors.forest },
  value: { fontSize: 16, color: colors.text },
});
