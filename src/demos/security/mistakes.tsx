import { Fixes } from '../shared/fixes';

export function SecurityMistakes() {
  return (
    <Fixes
      items={[
        ['The session is in AsyncStorage', 'Use the expo-secure-store adapter.'],
        ['A secret key is in an EXPO_PUBLIC_ variable', 'These values are copied into the app. Keep secrets on a server.'],
        ['.env was committed, then deleted', 'It is still in the Git history. Make a new key in the dashboard so the old one stops working.'],
        ["The app hides other users' data", 'Anyone can call your backend without your app. Enforce it with row level security.'],
        ['console.log(session) is still in the code', 'Remove it. Logs end up in screenshots and bug reports.'],
        ['A large JSON is in SecureStore', 'Large values can be rejected. Keep them small, or use SQLite.'],
        ['You wrote your own encryption', 'Use the Keychain and Keystore through expo-secure-store.'],
      ]}
    />
  );
}
