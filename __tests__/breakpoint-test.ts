import { columnsFor, sizeFor } from '../src/hooks/useBreakpoint';

// Test the edges: one below and one exactly on each breakpoint.
test.each([
  [360, 'small', 1],
  [599, 'small', 1],
  [600, 'medium', 2],
  [899, 'medium', 2],
  [900, 'large', 3],
])('%i dp is %s with %i column(s)', (width, size, columns) => {
  expect(sizeFor(width)).toBe(size);
  expect(columnsFor(sizeFor(width))).toBe(columns);
});
