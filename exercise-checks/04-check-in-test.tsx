import { render, screen, userEvent } from '@testing-library/react-native';
import * as Location from 'expo-location';
import { Linking } from 'react-native';

import { CheckIn } from '@exercises/04-check-in';

jest.mock('expo-location', () => ({
  Accuracy: { Lowest: 1, Low: 2, Balanced: 3, High: 4, Highest: 5 },
  requestForegroundPermissionsAsync: jest.fn(),
  getForegroundPermissionsAsync: jest.fn(),
  getCurrentPositionAsync: jest.fn(),
}));

const request = Location.requestForegroundPermissionsAsync as jest.Mock;
const position = Location.getCurrentPositionAsync as jest.Mock;
const answer = (granted: boolean, canAskAgain: boolean) => ({
  granted,
  canAskAgain,
  status: granted ? 'granted' : 'denied',
  expires: 'never',
});

beforeEach(() => {
  jest.clearAllMocks();
  request.mockResolvedValue(answer(true, true));
  position.mockResolvedValue({ coords: { latitude: 13.94112, longitude: 121.16309 } });
});

async function open() {
  const user = userEvent.setup();
  await render(<CheckIn />);
  return user;
}
const press = (user: ReturnType<typeof userEvent.setup>) => user.press(screen.getByRole('button', { name: 'Check in' }));

test('asks for permission only after the tap', async () => {
  const user = await open();
  expect(request).not.toHaveBeenCalled();
  await press(user);
  expect(request).toHaveBeenCalledTimes(1);
});

test('shows the position with 4 decimals', async () => {
  await press(await open());
  expect(await screen.findByText('Checked in at 13.9411, 121.1631')).toBeOnTheScreen();
});

test('shows that it is busy, and cannot be pressed twice', async () => {
  position.mockReturnValue(new Promise(() => {})); // never answers
  await press(await open());
  expect(await screen.findByRole('button', { name: 'Finding you...' })).toBeDisabled();
});

test('after a no, the app says what to do and does not read the position', async () => {
  request.mockResolvedValue(answer(false, true));
  await press(await open());
  expect(await screen.findByText(/front desk/)).toBeOnTheScreen();
  expect(position).not.toHaveBeenCalled();
  expect(screen.queryByRole('button', { name: 'Open Settings' })).toBeNull();
});

test('offers Settings when the phone will not ask again', async () => {
  const openSettings = jest.spyOn(Linking, 'openSettings').mockResolvedValue();
  request.mockResolvedValue(answer(false, false));
  const user = await open();
  await press(user);
  await user.press(await screen.findByRole('button', { name: 'Open Settings' }));
  expect(openSettings).toHaveBeenCalled();
});

test('shows a message when the position fails, and can try again', async () => {
  position.mockRejectedValue(new Error('GPS is off'));
  await press(await open());
  expect(await screen.findByText(/Could not find you/)).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Check in' })).toBeEnabled();
});
