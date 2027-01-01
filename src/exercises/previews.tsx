import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, ScrollView, StyleSheet, View } from 'react-native';

import { Body, Button, Code, Result, Toggle } from '@/components/ui';
import { courses } from '@/lib/courses';
import { ANA, createPracticeClient, PRACTICE_PASSWORD } from '@/lib/practice-server';
import * as myCart from './01-cart';
import { Notes } from './02-notes';
import * as mySession from './03-session-store';
import { CourseGrid } from './05-course-grid';
import * as cartSolution from './solutions/01-cart';
import { Notes as NotesSolution } from './solutions/02-notes';
import * as sessionSolution from './solutions/03-session-store';
import { CourseGrid as CourseGridSolution } from './solutions/05-course-grid';

/** Screens around the exercises. You do not have to edit these. */

const products = [
  { id: 'coffee', name: 'Iced coffee' },
  { id: 'bread', name: 'Pandesal' },
];

function cartPreview({ CartProvider, useCart }: Pick<typeof myCart, 'CartProvider' | 'useCart'>) {
  function Shop() {
    const { items, dispatch } = useCart();
    return (
      <ScrollView contentContainerStyle={styles.screen}>
        {products.map((product) => (
          <Button key={product.id} label={`Add ${product.name}`} onPress={() => dispatch({ type: 'add', product })} />
        ))}
        <Badge />
        {items.map((item) => (
          <View key={item.id} style={styles.row}>
            <Body style={styles.fill}>
              {item.name} x {item.qty}
            </Body>
            <Button label={`Remove ${item.name}`} kind="secondary" onPress={() => dispatch({ type: 'remove', id: item.id })} />
          </View>
        ))}
        <Button label="Clear" kind="secondary" onPress={() => dispatch({ type: 'clear' })} />
      </ScrollView>
    );
  }
  function Badge() {
    const { items } = useCart();
    return <Body>In the cart: {items.reduce((sum, item) => sum + item.qty, 0)}</Body>;
  }
  return function CartPreview() {
    return (
      <CartProvider>
        <Shop />
      </CartProvider>
    );
  };
}

function NotesPreview({ Screen }: { Screen: typeof Notes }) {
  const [{ client, rules }] = useState(() => createPracticeClient());
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);
  useEffect(() => {
    client.auth.signInWithPassword({ email: ANA, password: PRACTICE_PASSWORD }).then(() => setReady(true));
  }, [client]);
  if (!ready) return <ActivityIndicator style={styles.fill} />;
  return (
    <View style={styles.fill}>
      <View style={styles.bar}>
        <Toggle
          label="Remove the grant (every call fails)"
          value={broken}
          onChange={(value) => {
            setBroken(value);
            Object.assign(rules, { grant: !value });
          }}
        />
      </View>
      <Screen supabase={client} />
    </View>
  );
}

const fakeSession = { accessToken: 'fake-access-token', refreshToken: 'fake-refresh-token' };

function SessionPreview({ store, name }: { store: typeof mySession; name: string }) {
  const [output, setOutput] = useState('// press a button');
  const run = async (label: string, action: () => Promise<unknown>) => {
    try {
      const result = await action();
      const leaked = await AsyncStorage.getItem(store.SESSION_KEY);
      setOutput(
        `${label}: ${result === undefined ? 'done' : JSON.stringify(result)}\n\n// what a thief finds in AsyncStorage\n${leaked ?? 'nothing'}`,
      );
    } catch (error) {
      setOutput(`${label}\nError: ${error instanceof Error ? error.message : error}`);
    }
  };
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Body>{name}</Body>
      {Platform.OS === 'web' && (
        <Result ok={false}>expo-secure-store does not work in the browser. Use a phone, or run the automatic check.</Result>
      )}
      <Button label="Save a fake session" onPress={() => run('saveSession', () => store.saveSession(fakeSession))} />
      <Button label="Load it" kind="secondary" onPress={() => run('loadSession', store.loadSession)} />
      <Button label="Log out" kind="secondary" onPress={() => run('clearSession', store.clearSession)} />
      <Code>{output}</Code>
    </ScrollView>
  );
}

export const MyCart = cartPreview(myCart);
export const CartSolution = cartPreview(cartSolution);
export const MyNotes = () => <NotesPreview Screen={Notes} />;
export const NotesTarget = () => <NotesPreview Screen={NotesSolution} />;
export const MySession = () => <SessionPreview store={mySession} name="03-session-store.ts" />;
export const SessionSolution = () => <SessionPreview store={sessionSolution} name="solutions/03-session-store.ts" />;
export const MyGrid = () => <CourseGrid courses={courses} />;
export const GridSolution = () => <CourseGridSolution courses={courses} />;

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 12 },
  bar: { paddingHorizontal: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  fill: { flex: 1 },
});
