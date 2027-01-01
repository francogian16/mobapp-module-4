import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Body, Options, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';

/** A drawing of a phone with a camera cut-out and a home indicator. */
export function SafeAreas() {
  const [turned, setTurned] = useState<'Portrait' | 'Landscape'>('Landscape');
  const [respect, setRespect] = useState(false);
  const real = useSafeAreaInsets();
  const landscape = turned === 'Landscape';
  const insets = landscape ? { left: 36, right: 36, bottom: 16, top: 0 } : { top: 36, bottom: 20, left: 0, right: 0 };
  return (
    <>
      <Options label="Phone" options={['Portrait', 'Landscape']} value={turned} onChange={setTurned} />
      <Toggle label="Add the insets" value={respect} onChange={setRespect} />
      <View style={[styles.phone, landscape ? { width: 300, height: 150 } : { width: 160, height: 280 }]}>
        <View
          style={[
            styles.content,
            respect && {
              paddingTop: insets.top + 8,
              paddingBottom: insets.bottom + 8,
              paddingLeft: insets.left + 8,
              paddingRight: insets.right + 8,
            },
          ]}>
          <Text style={styles.text}>1. Read the slides</Text>
          <Text style={styles.text}>2. Do the exercise</Text>
          <View style={{ flex: 1 }} />
          <View style={styles.button}>
            <Text style={styles.buttonText}>Save</Text>
          </View>
        </View>
        <View style={[styles.cutout, landscape ? { left: 8, top: 45, width: 20, height: 60 } : { top: 8, left: 50, width: 60, height: 20 }]} />
        <View style={[styles.home, landscape ? { left: 100 } : { left: 30 }]} />
      </View>
      <Body>
        Your phone now: top {Math.round(real.top)}, right {Math.round(real.right)}, bottom {Math.round(real.bottom)}, left{' '}
        {Math.round(real.left)}
      </Body>
    </>
  );
}

const styles = StyleSheet.create({
  phone: { alignSelf: 'center', borderWidth: 3, borderColor: colors.text, borderRadius: 26, overflow: 'hidden', backgroundColor: colors.surface },
  content: { flex: 1, padding: 8 },
  text: { fontSize: 14, lineHeight: 20, color: colors.text },
  button: { padding: 6, borderRadius: 6, backgroundColor: colors.green },
  buttonText: { fontSize: 13, color: '#FFFFFF', fontWeight: '700', textAlign: 'center' },
  cutout: { position: 'absolute', borderRadius: 12, backgroundColor: colors.text },
  home: { position: 'absolute', bottom: 5, width: 94, height: 4, borderRadius: 2, backgroundColor: colors.text },
});
