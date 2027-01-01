import { render, screen } from '@testing-library/react-native';
import { StyleSheet } from 'react-native';

import { courses } from '@/lib/courses';
import { CourseGrid } from '@exercises/05-course-grid';

// The same hook that react-native exports, so the check can change the window size.
const dimensions = jest.requireActual('react-native/Libraries/Utilities/useWindowDimensions');
const windowIs = (width: number) =>
  jest.spyOn(dimensions, 'default').mockReturnValue({ width, height: 800, scale: 2, fontScale: 1 });

// FlatList gives numColumns to its rows, so count the cards that share a parent.
const cardsInFirstRow = () => {
  const [first] = screen.getAllByTestId('card');
  let row = first.parent;
  const count = (node: typeof first) => JSON.stringify(node.toJSON()).split('"testID":"card"').length - 1;
  while (row && count(row) < 1) row = row.parent;
  return row ? count(row) : 0;
};

afterEach(() => jest.restoreAllMocks());

test.each([
  [360, 1],
  [599, 1],
  [600, 2],
  [899, 2],
  [900, 3],
])('a window of %i dp has %i column(s)', async (width, columns) => {
  windowIs(width);
  await render(<CourseGrid courses={courses} />);
  expect(cardsInFirstRow()).toBe(columns);
});

test('rotating the phone does not crash', async () => {
  windowIs(400);
  const view = await render(<CourseGrid courses={courses} />);
  windowIs(800);
  await view.rerender(<CourseGrid courses={[...courses]} />);
  expect(cardsInFirstRow()).toBe(2);
});

test('cards have no fixed width or height', async () => {
  windowIs(400);
  await render(<CourseGrid courses={courses} />);
  const style = StyleSheet.flatten(screen.getAllByTestId('card')[0].props.style);
  expect(style.width).toBeUndefined();
  expect(style.height).toBeUndefined();
  expect(style.minHeight).toBeGreaterThanOrEqual(48);
});
