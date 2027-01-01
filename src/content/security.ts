import { LeakDemo } from '@/demos/security/leak-demo';
import { SecurityMistakes } from '@/demos/security/mistakes';
import { Owasp } from '@/demos/security/owasp';
import { PublicOrSecret } from '@/demos/security/public-or-secret';
import { SecureStoreDemo } from '@/demos/security/secure-store';
import { SecurityChecklist } from '@/demos/security/security-checklist';
import { TokenDemo } from '@/demos/security/token-demo';
import { WhereData } from '@/demos/security/where-data';
import type { Lesson } from './types';

export const security: Lesson = {
  id: 'security',
  title: 'Secure storage and security',
  summary: 'Protect tokens, and know what attackers can see',
  goal: 'Choose the right place for each kind of data, keep the session in secure storage, and check your app before you submit it.',
  deck: 'Secure_Storage_and_Mobile_Security_Basics.pptx',
  steps: [
    {
      title: 'Where can data live?',
      body: [
        'Memory is gone when the app closes. AsyncStorage and SQLite survive, but their files are not encrypted. expo-secure-store uses the Keychain on iOS and the Keystore on Android.',
        'If it lets someone act as the user, it goes in secure storage.',
      ],
      task: 'Choose a place for each one.',
      Demo: WhereData,
      file: 'security/where-data.tsx',
    },
    {
      title: 'The expo-secure-store API',
      body: [
        'Three async functions cover almost everything. A key may have letters, numbers, dots, dashes and underscores.',
        'Keep values small, because the phone can refuse large ones. Do not rely on what happens after an uninstall.',
      ],
      code: `
await SecureStore.setItemAsync('pin_hint', 'blue');
const hint = await SecureStore.getItemAsync('pin_hint'); // or null
await SecureStore.deleteItemAsync('pin_hint');`,
      task: 'Save, close the app, open it and read. Then try a key with a space.',
      Demo: SecureStoreDemo,
      file: 'security/secure-store.tsx',
    },
    {
      title: 'Keep the session there',
      body: [
        'Supabase accepts any object with getItem, setItem and removeItem. This adapter sends the session to secure storage, and nothing else in the app changes.',
      ],
      code: `
const secureStorage = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) =>
    SecureStore.setItemAsync(key, value),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};`,
      task: 'Log in with each storage. This is a drawing of the files, not your real ones.',
      Demo: LeakDemo,
      file: 'security/leak-demo.tsx',
      note: { title: 'The real one', text: 'Open src/lib/secure-storage.ts and src/lib/supabase.ts.' },
    },
    {
      title: 'What is inside a session?',
      body: [
        'The access token proves who the user is. It expires in about an hour. The refresh token gets new ones.',
        'Anyone can read an access token. Only the server can sign one.',
      ],
      task: 'Log in and decode the token.',
      Demo: TokenDemo,
      file: 'security/token-demo.tsx',
      note: { title: 'Never log tokens', text: 'console.log output ends up in screenshots and bug reports. This demo uses a fake token.' },
    },
    {
      title: 'Your app file is public',
      body: [
        'Anyone can download your app, unpack it and read the JavaScript. Expo copies every EXPO_PUBLIC_ value into it.',
        'A secret inside the app is not a secret. Security comes from the server.',
      ],
      task: 'Decide what can ship.',
      Demo: PublicOrSecret,
      file: 'security/public-or-secret.tsx',
    },
    {
      title: 'OWASP Mobile Top 10',
      body: [
        'OWASP lists the ten most common security risks in mobile apps. Use it as a checklist. You do not have to memorize it.',
      ],
      task: 'Open each risk to see what it means in your app.',
      Demo: Owasp,
      file: 'security/owasp.tsx',
    },
    {
      title: 'Check your own app',
      body: ['Go through this list before you submit the graded task.'],
      task: 'Your ticks are saved on this device.',
      Demo: SecurityChecklist,
      file: 'security/security-checklist.tsx',
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix out loud before you open each one.'],
      Demo: SecurityMistakes,
      file: 'security/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'Where does the Supabase session go?',
      options: ['AsyncStorage', 'expo-sqlite', 'expo-secure-store', 'Context only'],
      answer: 2,
      why: 'It contains tokens that let someone act as the user.',
    },
    {
      question: 'You put a paid API key in EXPO_PUBLIC_API_KEY. Who can read it?',
      options: ['Only you', 'Anyone with the app file', 'Only Expo', 'Only signed-in users'],
      answer: 1,
      why: 'Expo copies EXPO_PUBLIC_ values into the JavaScript bundle.',
    },
    {
      question: 'You committed a secret key and deleted it in the next commit. What now?',
      options: ['Nothing, it is gone', 'Rename the repository', 'Make the repository public', 'Replace the key in the dashboard'],
      answer: 3,
      why: 'The key is still in the Git history.',
    },
    {
      question: 'Which key name does SecureStore accept?',
      options: ['user.session-1', 'user session', 'user/session', 'session!'],
      answer: 0,
      why: 'Only letters, numbers, dots, dashes and underscores.',
    },
    {
      question: "What really stops Ben from reading Ana's notes?",
      options: [
        'The app does not show them',
        'The notes screen is protected',
        'Row level security on the server',
        'The publishable key',
      ],
      answer: 2,
      why: 'Ben can call the server without your app.',
    },
  ],
};
