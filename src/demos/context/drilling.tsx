import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Body, Options, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';

/** uses: this component shows the user. Otherwise it only passes the prop down. */
const tree = [
  { name: 'App', depth: 0, uses: false },
  { name: 'HomeScreen', depth: 1, uses: false },
  { name: 'Header', depth: 2, uses: true },
  { name: 'AccountScreen', depth: 1, uses: false },
  { name: 'AccountPanel', depth: 2, uses: false },
  { name: 'Avatar', depth: 3, uses: true },
];
const extra = [
  { name: 'OrdersScreen', depth: 1, uses: false },
  { name: 'OrdersPanel', depth: 2, uses: false },
  { name: 'ShippingName', depth: 3, uses: true },
];

export function Drilling() {
  const [way, setWay] = useState<'Props' | 'Context'>('Props');
  const [orders, setOrders] = useState(false);
  const shown = orders ? [...tree, ...extra] : tree;
  const middle = shown.filter((part) => !part.uses && part.name !== 'App').length;
  return (
    <>
      <Options label="How the user travels" options={['Props', 'Context']} value={way} onChange={setWay} />
      <Toggle label="Add an Orders screen" value={orders} onChange={setOrders} />
      <View>
        {shown.map(({ name, depth, uses }) => {
          const forwards = way === 'Props' && !uses && name !== 'App';
          return (
            <View key={name} style={[styles.row, { marginLeft: depth * 20 }]}>
              <Text style={[styles.name, forwards && styles.forwards]}>{name}</Text>
              <Text style={[styles.role, forwards && styles.forwards]}>
                {name === 'App' ? 'owns user' : uses ? 'shows user' : forwards ? 'only passes user' : ''}
              </Text>
            </View>
          );
        })}
      </View>
      <Body accessibilityLiveRegion="polite">
        {way === 'Props'
          ? `${middle} components carry a prop they never use.`
          : '0 components carry a prop they never use.'}
      </Body>
    </>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 10, paddingVertical: 6 },
  name: { fontSize: 15, fontWeight: '700', color: colors.forest },
  role: { fontSize: 15, color: colors.muted },
  forwards: { color: colors.danger },
});
