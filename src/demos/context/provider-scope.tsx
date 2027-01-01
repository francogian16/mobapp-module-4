import { createContext, useContext, useState, type ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Options, Stage } from '@/components/ui';
import { colors } from '@/constants/theme';

const NameContext = createContext('Guest');

const places = ['App', 'Profile', 'Nowhere'] as const;
type Place = (typeof places)[number];

export function ProviderScope() {
  const [place, setPlace] = useState<Place>('App');
  // Wraps its children in the provider only at the chosen place.
  const provideAt = (here: Place, children: ReactNode) =>
    place === here ? <NameContext value="Ana">{children}</NameContext> : children;
  return (
    <>
      <Options label="Put the provider around" options={places} value={place} onChange={setPlace} />
      <Stage>
        {provideAt(
          'App',
          <Box name="App">
            <Box name="Home">
              <Reader />
            </Box>
            {provideAt(
              'Profile',
              <Box name="Profile">
                <Reader />
              </Box>,
            )}
          </Box>,
        )}
      </Stage>
    </>
  );
}

/** Reads the context. Nobody passes it a prop. */
function Reader() {
  const name = useContext(NameContext);
  return <Text style={styles.reader}>useContext gives: {name}</Text>;
}

function Box({ name, children }: { name: string; children: ReactNode }) {
  return (
    <View style={styles.box}>
      <Text style={styles.name}>{name}</Text>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8, padding: 10, borderWidth: 1, borderColor: colors.border, borderRadius: 8 },
  name: { fontSize: 15, fontWeight: '700', color: colors.forest },
  reader: { fontSize: 15, color: colors.text },
});
