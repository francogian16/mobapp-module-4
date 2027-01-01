import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Body, Toggle } from '@/components/ui';
import { colors } from '@/constants/theme';
import { DeviceFrame } from '../shared/device-frame';

const cards = ['Notes', 'Grades', 'Schedule', 'Library'];

export function FlexFirst() {
  const [flexible, setFlexible] = useState(false);
  return (
    <>
      <Toggle label="Use flex and percentages" value={flexible} onChange={setFlexible} />
      <DeviceFrame>
        {() => (
          <View style={styles.screen}>
            <View style={[styles.content, flexible ? styles.contentFlex : styles.contentFixed]}>
              <View style={[styles.photo, flexible ? { aspectRatio: 16 / 9, maxHeight: 180 } : { height: 120 }]} />
              <View style={styles.grid}>
                {cards.map((name) => (
                  <View key={name} style={[styles.card, flexible ? styles.cardFlex : styles.cardFixed]}>
                    <Text style={styles.text}>{name}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        )}
      </DeviceFrame>
      <Body>
        {flexible
          ? 'Cards share the width. maxWidth keeps the content readable on a tablet.'
          : 'width: 390 came from one phone. It is cut off on a small phone and leaves a gap on a tablet.'}
      </Body>
    </>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  content: { gap: 12 },
  contentFixed: { width: 390 },
  contentFlex: { width: '100%', maxWidth: 640, alignSelf: 'center' },
  photo: { width: '100%', borderRadius: 8, backgroundColor: colors.leaf },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { minHeight: 64, justifyContent: 'center', padding: 12, borderRadius: 8, backgroundColor: colors.mint },
  cardFixed: { width: 189 },
  cardFlex: { flexBasis: '47%', flexGrow: 1 },
  text: { fontSize: 20, fontWeight: '700', color: colors.forest },
});
