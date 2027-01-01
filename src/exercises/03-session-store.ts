/**
 * EXERCISE 3: Fix the leaks (Lesson 3)
 * This code works, but it is not safe. Find the problems and fix them.
 * Check your work in the terminal: npm run check -- 03
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

export type SavedSession = { accessToken: string; refreshToken: string };

// TODO 1: SecureStore does not accept this name. Rename it to 'user-session'.
export const SESSION_KEY: string = 'user session';

export async function saveSession(session: SavedSession) {
  // TODO 2: this prints the tokens. Remove it.
  console.log('Saving session', session);
  // TODO 3: anyone with a copy of the files can read AsyncStorage. Use expo-secure-store.
  await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export async function loadSession(): Promise<SavedSession | null> {
  // TODO 4: read it from expo-secure-store. Return null when nothing is saved.
  const json = await AsyncStorage.getItem(SESSION_KEY);
  return json ? JSON.parse(json) : null;
}

export async function clearSession() {
  // TODO 5: log out does nothing, so the next person is still logged in. Delete the session.
}
