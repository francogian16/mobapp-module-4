import { useState } from 'react';
import { PixelRatio, StyleSheet, View } from 'react-native';

import { Body, Options, Stage, Stepper } from '@/components/ui';
import { colors } from '@/constants/theme';

const ratios = { 'Low-density, 1.5': 1.5, 'Typical, 2': 2, 'Sharp, 3': 3 } as const;
type Ratio = keyof typeof ratios;

export function PixelRatioDemo() {
  const [width, setWidth] = useState(100);
  const [screen, setScreen] = useState<Ratio>('Typical, 2');
  return (
    <>
      <Stepper label="width" value={width} onChange={setWidth} min={50} max={250} step={25} />
      <Options label="Screen" options={Object.keys(ratios) as Ratio[]} value={screen} onChange={setScreen} />
      <Stage>
        <View style={[styles.box, { width }]} />
      </Stage>
      <Body accessibilityLiveRegion="polite">
        {width} dp x {ratios[screen]} = {width * ratios[screen]} physical pixels. The box keeps its size.
      </Body>
      <Body>Your screen: {PixelRatio.get().toFixed(2)}</Body>
    </>
  );
}

const styles = StyleSheet.create({ box: { height: 40, borderRadius: 6, backgroundColor: colors.green } });
