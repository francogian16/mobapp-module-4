import type { ComponentType } from 'react';

import { CheckIn } from './04-check-in';
import {
  CartSolution,
  GridSolution,
  MyCart,
  MyGrid,
  MyNotes,
  MySession,
  NotesTarget,
  SessionSolution,
} from './previews';
import { CheckIn as CheckInSolution } from './solutions/04-check-in';

export type Exercise = {
  id: string;
  title: string;
  goal: string;
  /** Files to edit, from the project folder. */
  files: string[];
  /** Runs only this exercise's automatic check. */
  command: string;
  Mine: ComponentType;
  Target: ComponentType;
  hints: string[];
  /** What students confirm about their own version. */
  checks: string[];
};

export const exercises: Exercise[] = [
  {
    id: 'exercise-cart',
    title: 'Cart context',
    goal: 'Write a reducer, a provider and a hook, so every screen shares one cart.',
    files: ['src/exercises/01-cart.tsx'],
    command: 'npm run check -- 01',
    Mine: MyCart,
    Target: CartSolution,
    hints: [
      'items.some((item) => item.id === action.product.id) tells you if the product is already in the cart.',
      'To raise the qty, map over the items and return { ...item, qty: item.qty + 1 } for the one that matches.',
      'const [items, dispatch] = useReducer(cartReducer, []);',
      'src/context/CartContext.tsx has the same three parts, without the quantity.',
    ],
    checks: [
      'Adding the same product twice shows x 2, not two rows',
      'Remove and Clear work',
      'useCart throws a clear error without a provider',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-notes',
    title: 'Notes with Supabase',
    goal: 'Show errors, and add rename and delete to a list of notes.',
    files: ['src/exercises/02-notes.tsx'],
    command: 'npm run check -- 02',
    Mine: MyNotes,
    Target: NotesTarget,
    hints: [
      'const { error } = await supabase.from(...)... Then: if (error) setError(error.message).',
      "supabase.from('notes').update({ title }).eq('id', id)",
      "supabase.from('notes').delete().eq('id', id)",
      'Adding an empty title is a quick way to see an error. The switch in the preview is another.',
    ],
    checks: [
      'A new note appears in the list, and the input is empty again',
      'Rename and Delete change one note only',
      'When a call fails, I see a message',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-session',
    title: 'Fix the leaks',
    goal: 'This code saves a login in an unsafe way. Find the problems and fix them.',
    files: ['src/exercises/03-session-store.ts'],
    command: 'npm run check -- 03',
    Mine: MySession,
    Target: SessionSolution,
    hints: [
      "import * as SecureStore from 'expo-secure-store';",
      'The three functions are setItemAsync, getItemAsync and deleteItemAsync.',
      'getItemAsync gives a string or null, so you still need JSON.parse.',
      'After the fix, the preview finds nothing in AsyncStorage.',
    ],
    checks: [
      'Nothing is saved in AsyncStorage',
      'No token is printed in the terminal',
      'After Log out, Load gives null',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-checkin',
    title: 'Check in with your position',
    goal: 'Ask for permission at the right moment, and handle yes, no and never.',
    files: ['src/exercises/04-check-in.tsx'],
    command: 'npm run check -- 04',
    Mine: CheckIn,
    Target: CheckInSolution,
    hints: [
      'const { granted, canAskAgain } = await Location.requestForegroundPermissionsAsync();',
      'You can return early inside try. finally still runs.',
      'coords.latitude.toFixed(4) gives 4 decimals.',
      'Said no already? Turn the permission on again in Settings, under Expo Go.',
    ],
    checks: [
      'The phone asks only after I tap Check in',
      'I see my position',
      'If I say no, the app still works and tells me what to do',
      'The automatic check passes',
    ],
  },
  {
    id: 'exercise-grid',
    title: 'Responsive course grid',
    goal: 'Turn a layout made for one phone into one that fits every screen.',
    files: ['src/exercises/05-course-grid.tsx'],
    command: 'npm run check -- 05',
    Mine: MyGrid,
    Target: GridSolution,
    hints: [
      'const { width } = useWindowDimensions();',
      'const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;',
      'key={columns} makes a new list each time the number changes.',
      'columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}',
    ],
    checks: [
      'One column in portrait, more in landscape or on a wide window',
      'Rotating does not crash the app',
      'With the largest text, nothing is cut off',
      'The automatic check passes',
    ],
  },
];
