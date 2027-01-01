import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';

import { clearSession, loadSession, saveSession, SESSION_KEY } from '@exercises/03-session-store';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
jest.mock('expo-secure-store', () => {
  const saved = new Map<string, string>();
  return {
    setItemAsync: jest.fn(async (key: string, value: string) => void saved.set(key, value)),
    getItemAsync: jest.fn(async (key: string) => saved.get(key) ?? null),
    deleteItemAsync: jest.fn(async (key: string) => void saved.delete(key)),
  };
});

const session = { accessToken: 'secret-access', refreshToken: 'secret-refresh' };
let log: jest.SpyInstance;

beforeEach(async () => {
  jest.clearAllMocks();
  await AsyncStorage.clear();
  log = jest.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => log.mockRestore());

test('the key has only characters that SecureStore accepts', () => {
  expect(SESSION_KEY).toMatch(/^[\w.-]+$/);
});

test('saves in SecureStore and not in AsyncStorage', async () => {
  await saveSession(session);
  expect(SecureStore.setItemAsync).toHaveBeenCalledWith(SESSION_KEY, expect.stringContaining('secret-refresh'));
  expect(await AsyncStorage.getAllKeys()).toEqual([]);
});

test('does not print the tokens', async () => {
  await saveSession(session);
  expect(JSON.stringify(log.mock.calls)).not.toContain('secret');
});

test('loads the session from SecureStore', async () => {
  await saveSession(session);
  expect(await loadSession()).toEqual(session);
  expect(SecureStore.getItemAsync).toHaveBeenCalledWith(SESSION_KEY);
});

test('after log out there is no session', async () => {
  await saveSession(session);
  await clearSession();
  expect(await loadSession()).toBeNull();
});
