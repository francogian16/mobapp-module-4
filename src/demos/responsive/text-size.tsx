import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Options, Result, Stage, Stepper } from '@/components/ui';
import { colors } from '@/constants/theme';

const items = ['Submit the signup form before Friday', 'Bring your student ID'];

export function TextSize() {
  const [percent, setPercent] = useState(100);
  const [style, setStyle] = useState<'height: 48' | 'minHeight: 48'>('height: 48');
  const grows = style === 'minHeight: 48';
  // The demo plays the part of the phone's text setting, so it turns the real one off.
  const text = { fontSize: (16 * percent) / 100, lineHeight: (22 * percent) / 100 };
  return (
    <>
      <Stepper label="Text size in Settings, %" value={percent} onChange={setPercent} min={100} max={200} step={25} />
      <Options label="Row style" options={['height: 48', 'minHeight: 48']} value={style} onChange={setStyle} />
      <Stage style={{ gap: 8 }}>
        {items.map((item) => (
          <View key={item} style={[styles.row, grows ? { minHeight: 48, paddingVertical: 12 } : { height: 48 }]}>
            <Text allowFontScaling={false} style={[styles.text, text]}>
              {item}
            </Text>
          </View>
        ))}
      </Stage>
      {percent >= 150 && (
        <Result ok={grows}>{grows ? 'The row grows with the text.' : 'The text does not fit in 48 dp, so it is cut off.'}</Result>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  row: { justifyContent: 'center', paddingHorizontal: 12, overflow: 'hidden', borderRadius: 8, backgroundColor: colors.mint },
  text: { color: colors.text },
});
