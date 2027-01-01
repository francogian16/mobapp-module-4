import { render, screen, userEvent } from '@testing-library/react-native';

import { ThemeProvider } from '../src/context/ThemeContext';
import { ThemeDemo } from '../src/demos/context/theme-demo';

test('one component changes the theme and another shows it', async () => {
  const user = userEvent.setup();
  await render(
    <ThemeProvider>
      <ThemeDemo />
    </ThemeProvider>,
  );
  expect(screen.getByText('HomePanel reads: light')).toBeOnTheScreen();
  await user.press(screen.getByRole('button', { name: /Theme: light/ }));
  expect(screen.getByText('HomePanel reads: dark')).toBeOnTheScreen();
});
