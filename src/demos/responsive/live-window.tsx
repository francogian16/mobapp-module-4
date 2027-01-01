import { PixelRatio, useWindowDimensions } from 'react-native';

import { Table } from '@/components/table';
import { sizeFor } from '@/hooks/useBreakpoint';

export function LiveWindow() {
  const { width, height, fontScale } = useWindowDimensions();
  return (
    <Table
      rows={[
        ['Width', `${Math.round(width)} dp`],
        ['Height', `${Math.round(height)} dp`],
        ['Orientation', width > height ? 'Landscape' : 'Portrait'],
        ['Breakpoint', sizeFor(width)],
        ['Pixel ratio', PixelRatio.get().toFixed(2)],
        ['Text size', `${Math.round(fontScale * 100)}%`],
      ]}
    />
  );
}
