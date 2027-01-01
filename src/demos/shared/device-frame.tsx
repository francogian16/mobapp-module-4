import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { Caption, Options } from '@/components/ui';
import { colors } from '@/constants/theme';

const devices = {
  'Small phone': [360, 640],
  'Large phone': [430, 800],
  'Phone, landscape': [800, 360],
  Tablet: [1000, 700],
} as const;
type Device = keyof typeof devices;

/**
 * Draws children at another device's size, then shrinks the picture to fit here.
 * Inside it, 100 dp still means 100 dp of that device.
 */
export function DeviceFrame({ children }: { children: (width: number, height: number) => ReactNode }) {
  const [device, setDevice] = useState<Device>('Small phone');
  const [space, setSpace] = useState(0);
  const [width, height] = devices[device];
  const scale = Math.min(space / width, 320 / height);
  return (
    <>
      <Options label="Device" options={Object.keys(devices) as Device[]} value={device} onChange={setDevice} />
      <View onLayout={(event) => setSpace(event.nativeEvent.layout.width)} style={{ height: height * scale }}>
        {space > 0 && (
          <View style={[styles.device, { width, height, transform: [{ scale }] }]}>{children(width, height)}</View>
        )}
      </View>
      <Caption>
        {width} x {height} dp, shrunk to fit
      </Caption>
    </>
  );
}

const styles = StyleSheet.create({
  device: {
    position: 'absolute',
    transformOrigin: 'top left',
    overflow: 'hidden',
    borderWidth: 4,
    borderRadius: 24,
    borderColor: colors.text,
    backgroundColor: colors.surface,
  },
});
