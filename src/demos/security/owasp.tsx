import { Fixes } from '../shared/fixes';

export function Owasp() {
  return (
    <Fixes
      items={[
        ['M1 Improper Credential Usage', 'No secret keys in the app. Tokens go in SecureStore.'],
        ['M2 Inadequate Supply Chain Security', 'Install with npx expo install. Look at a new package before you add it.'],
        ['M3 Insecure Authentication/Authorization', 'Supabase Auth plus row level security.'],
        ['M4 Insufficient Input/Output Validation', 'Validate in the form and again in the database with check.'],
        ['M5 Insecure Communication', 'Use HTTPS only.'],
        ['M6 Inadequate Privacy Controls', 'Ask only for the permissions you use (Lesson 4).'],
        ['M7 Insufficient Binary Protections', 'Assume people can unpack your app file.'],
        ['M8 Security Misconfiguration', 'Turn on row level security. Grant only what the app needs.'],
        ['M9 Insecure Data Storage', 'Nothing sensitive in AsyncStorage.'],
        ['M10 Insufficient Cryptography', 'Use the Keychain and Keystore. Do not invent encryption.'],
      ]}
    />
  );
}
