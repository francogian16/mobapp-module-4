import * as SecureStore from 'expo-secure-store';

export type SavedSession = { accessToken: string; refreshToken: string };

export const SESSION_KEY: string = 'user-session';

export async function saveSession(session: SavedSession) {
  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

export async function loadSession(): Promise<SavedSession | null> {
  const json = await SecureStore.getItemAsync(SESSION_KEY);
  return json ? JSON.parse(json) : null;
}

export async function clearSession() {
  await SecureStore.deleteItemAsync(SESSION_KEY);
}
