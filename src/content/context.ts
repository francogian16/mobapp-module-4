import { CartDemo } from '@/demos/context/cart-demo';
import { Drilling } from '@/demos/context/drilling';
import { HookCheck } from '@/demos/context/hook-check';
import { ContextMistakes } from '@/demos/context/mistakes';
import { ProviderScope } from '@/demos/context/provider-scope';
import { Rerenders } from '@/demos/context/rerenders';
import { ThemeDemo } from '@/demos/context/theme-demo';
import { ThemeLink } from '@/demos/context/theme-link';
import { WhereState } from '@/demos/context/where-state';
import type { Lesson } from './types';

export const context: Lesson = {
  id: 'context',
  title: 'Global state with Context',
  summary: 'Share data between screens without passing props',
  goal: 'Build a context with a provider and a hook, add a reducer, and decide when Context is the right tool.',
  deck: 'Global_State_with_the_Context_API.pptx',
  steps: [
    {
      title: 'The problem: prop drilling',
      body: [
        'Many screens need the signed-in user. With props, every component in between must receive the user and pass it on, even if it never uses it.',
      ],
      task: 'Count the red components. Add a screen, then switch to Context.',
      Demo: Drilling,
      file: 'context/drilling.tsx',
    },
    {
      title: 'Create, provide, read',
      body: [
        'createContext makes the channel. The provider puts a value in it. useContext reads the value from any component below the provider.',
        'A reader with no provider above it gets the default value.',
      ],
      code: `
const NameContext = createContext('Guest');   // 1. create

<NameContext value="Ana">                     // 2. provide
  <Profile />
</NameContext>

const name = useContext(NameContext);         // 3. read`,
      task: 'Move the provider. Predict what each reader shows.',
      Demo: ProviderScope,
      file: 'context/provider-scope.tsx',
    },
    {
      title: 'A provider that owns state',
      body: [
        'Put each context in its own file. The provider component keeps the state and shares the value together with the function that changes it.',
      ],
      code: `
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light');
  const toggleTheme = () =>
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext>
  );
}`,
      task: 'The button and the panel are separate components. Neither passes a prop to the other.',
      Demo: ThemeDemo,
      file: 'context/theme-demo.tsx',
      note: {
        title: 'Older code looks different',
        text: 'Before React 19 you had to write <ThemeContext.Provider value={...}>. It still works.',
      },
    },
    {
      title: 'Read it through a custom hook',
      body: [
        'Screens call useTheme() and never touch the context itself. If someone forgets the provider, the hook says so in plain words.',
      ],
      code: `
export function useTheme() {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('useTheme needs a ThemeProvider');
  return value;
}`,
      task: 'Turn the provider off. Compare the two error messages.',
      Demo: HookCheck,
      file: 'context/hook-check.tsx',
    },
    {
      title: 'Provide it in the root layout',
      body: [
        'src/app/_layout.tsx wraps every screen, so a provider there reaches the whole app. You can nest several. If one needs another, put the one it needs on the outside.',
      ],
      code: `
<AuthProvider>
  <ThemeProvider>
    <Stack />
  </ThemeProvider>
</AuthProvider>`,
      task: 'Change the theme here, then open another screen.',
      Demo: ThemeLink,
      file: 'context/theme-link.tsx',
      note: { title: 'The real one', text: 'Open src/app/_layout.tsx. ThemeProvider is there, around the Stack.' },
    },
    {
      title: 'Several rules? Add a reducer',
      body: [
        'A cart can add, remove and clear. A reducer keeps those rules in one pure function. Screens only dispatch an action that says what happened.',
      ],
      code: `
function cartReducer(items: Item[], action: Action) {
  switch (action.type) {
    case 'add':    return [...items, action.item];
    case 'remove': return items.filter((i) => i.id !== action.id);
    case 'clear':  return [];
  }
}`,
      task: 'Change the cart and read the action that was sent.',
      Demo: CartDemo,
      file: 'context/cart-demo.tsx',
      note: {
        title: 'Easy to test',
        text: 'The reducer needs no screen. See __tests__/cart-reducer-test.ts.',
      },
    },
    {
      title: 'Every reader renders again',
      body: [
        'When the value of a context changes, every component that reads it renders again. With one big context, a theme change also reaches the cart.',
        'Split contexts by topic. If a provider itself renders often, you can also keep its value the same with useMemo.',
      ],
      task: 'Press Change theme a few times and watch CartLabel. Then split the contexts.',
      Demo: Rerenders,
      file: 'context/rerenders.tsx',
    },
    {
      title: 'Where should state live?',
      body: ['Start with useState. Move state up only when a second screen needs it.'],
      task: 'Choose a place for each one.',
      Demo: WhereState,
      file: 'context/where-state.tsx',
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix out loud before you open each one.'],
      Demo: ContextMistakes,
      file: 'context/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'What is prop drilling?',
      options: [
        'Passing props through components that do not use them',
        'Passing too many props to one component',
        'Changing a prop inside a component',
        'Reading a context without a provider',
      ],
      answer: 0,
      why: 'The components in the middle only forward the prop.',
    },
    {
      question: 'Where do you put a provider that every screen needs?',
      options: ['In each screen', 'In src/app/(tabs)/index.tsx', 'In src/app/_layout.tsx', 'In app.json'],
      answer: 2,
      why: 'The root layout wraps every route.',
    },
    {
      question: 'Why does useTheme() throw when the value is undefined?',
      options: [
        'To make the app faster',
        'So a missing provider gives a clear message',
        'Because React requires it',
        'To reset the theme',
      ],
      answer: 1,
      why: 'Otherwise you get a confusing error about undefined somewhere else.',
    },
    {
      question: 'Which reducer case is right for adding an item?',
      options: [
        'items.push(action.item); return items;',
        'return action.item;',
        'items = items + action.item;',
        'return [...items, action.item];',
      ],
      answer: 3,
      why: 'React needs a new array to see the change.',
    },
    {
      question: 'Only one screen uses a search text. Where does it go?',
      options: ['Context', 'useState in that screen', 'Context + useReducer', 'Secure storage'],
      answer: 1,
      why: 'Context is for data that many screens read.',
    },
  ],
};
