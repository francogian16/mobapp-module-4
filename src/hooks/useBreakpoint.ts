import { useWindowDimensions } from 'react-native';

export type Size = 'small' | 'medium' | 'large';

export const sizeFor = (width: number): Size => (width >= 900 ? 'large' : width >= 600 ? 'medium' : 'small');

export const columnsFor = (size: Size) => (size === 'large' ? 3 : size === 'medium' ? 2 : 1);

/** The window size right now. Updates on rotation, split screen and unfolding. */
export function useBreakpoint() {
  const { width, height } = useWindowDimensions();
  return { width, height, isLandscape: width > height, size: sizeFor(width) };
}
