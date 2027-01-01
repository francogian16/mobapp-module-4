import { AuthDemo } from '@/demos/supabase/auth-demo';
import { BackendChoice } from '@/demos/supabase/backend-choice';
import { Connection } from '@/demos/supabase/connection';
import { CrudDemo } from '@/demos/supabase/crud-demo';
import { SupabaseMistakes } from '@/demos/supabase/mistakes';
import { OpenNotes, OpenNotesList } from '@/demos/supabase/notes-link';
import { RlsDemo } from '@/demos/supabase/rls-demo';
import { SessionEvents } from '@/demos/supabase/session-events';
import type { Lesson } from './types';

export const supabase: Lesson = {
  id: 'supabase',
  title: 'Supabase login and CRUD',
  summary: 'Accounts, a database, and rules for who sees what',
  goal: 'Sign users up, protect screens, and create, read, update and delete rows that only their owner can see.',
  deck: 'Supabase_Authentication_and_CRUD.pptx',
  steps: [
    {
      title: 'Why a backend?',
      body: [
        'Accounts and data that follow the user need a server. A backend as a service gives you login, a database and an API without writing server code.',
      ],
      task: 'Compare the two services.',
      Demo: BackendChoice,
      file: 'supabase/backend-choice.tsx',
      note: {
        title: 'Demo day',
        text: 'Free Supabase projects pause after a week without use. Open yours the day before.',
      },
    },
    {
      title: 'Keep settings in .env',
      body: [
        'Copy .env.example to .env and paste two values from your dashboard: Project > Connect. Then restart the server.',
        'Git ignores .env. Never put the secret key in it, because the app file is public.',
      ],
      code: `
npx expo install @supabase/supabase-js react-native-url-polyfill

# .env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=`,
      Demo: Connection,
      file: 'supabase/connection.tsx',
      note: {
        title: 'You do not need an account yet',
        text: 'The demos use the real supabase-js package with a pretend server on your phone. Use made-up emails and passwords.',
      },
    },
    {
      title: 'One client for the whole app',
      body: [
        'Create the client once in src/lib/supabase.ts and import it everywhere. persistSession keeps the user logged in after a restart.',
        'The listener refreshes tokens only while the app is open.',
      ],
      code: `
export const supabase = createClient(url, publishableKey, {
  auth: { storage: secureStorage, autoRefreshToken: true,
    persistSession: true, detectSessionInUrl: false },
});

AppState.addEventListener('change', (state) => {
  if (state === 'active') supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});`,
      note: {
        title: 'Different from the slide',
        text: 'The slide starts with localStorage and changes it in Lesson 3. This project already uses secure storage.',
      },
    },
    {
      title: 'A table with an owner',
      body: [
        'Run supabase/notes.sql in the SQL Editor of your project. user_id fills itself in with the signed-in user, so the app never sends it.',
        'Since October 2026 a new table also needs the grant. Without it you get error 42501.',
      ],
      code: `
create table public.notes (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid()
    references auth.users on delete cascade,
  title text not null check (char_length(title) between 1 and 100),
  created_at timestamptz not null default now()
);
grant select, insert, update, delete
  on public.notes to authenticated;
alter table public.notes enable row level security;
create policy "Owners manage their notes" on public.notes
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);`,
    },
    {
      title: 'Row level security',
      body: [
        'Ana and Ben run the same query. The server adds the condition from the policy, so each one gets only their own rows. A changed app cannot get around it.',
      ],
      task: 'Run it as Ana and as Ben. Then turn off one part of the SQL at a time.',
      Demo: RlsDemo,
      file: 'supabase/rls-demo.tsx',
    },
    {
      title: 'Sign up and log in',
      body: [
        'Supabase calls do not throw. They return { data, error }, so check error every time.',
        'Confirm email is on by default, and the built-in service sends only 2 emails an hour. Turn it off for class projects.',
      ],
      code: `
const { error } = await supabase.auth.signInWithPassword({
  email, password,
});
if (error) setMessage(error.message);`,
      task: 'Log in before you sign up. Try a 3-letter password. Then sign up for real.',
      Demo: AuthDemo,
      file: 'supabase/auth-demo.tsx',
    },
    {
      title: 'Share the session',
      body: [
        'AuthContext is the pattern from Lesson 1. getSession restores a saved login. onAuthStateChange runs on log in, log out and token refresh.',
      ],
      code: `
useEffect(() => {
  supabase.auth.getSession().then(({ data }) => {
    setSession(data.session);
    setLoading(false);
  });
  const { data } = supabase.auth.onAuthStateChange(
    (_event, next) => setSession(next),
  );
  return () => data.subscription.unsubscribe();
}, []);`,
      task: 'Log in, refresh and log out. Watch the events and the two readers.',
      Demo: SessionEvents,
      file: 'supabase/session-events.tsx',
      note: { title: 'The real one', text: 'Open src/context/AuthContext.tsx.' },
    },
    {
      title: 'Protect screens',
      body: [
        'Stack.Protected makes a screen available only while guard is true. You do not navigate after a login: the session changes, and the router shows the right screen.',
        'Wait while the saved session loads, or the login screen flashes.',
      ],
      code: `
if (loading) return null;
return (
  <Stack>
    <Stack.Protected guard={!!session}>
      <Stack.Screen name="(tabs)" />
    </Stack.Protected>
    <Stack.Protected guard={!session}>
      <Stack.Screen name="login" />
    </Stack.Protected>
  </Stack>
);`,
      task: 'Log in as Ana, go back, and open the app again. Then log out.',
      Demo: OpenNotes,
      file: 'supabase/notes-link.tsx',
    },
    {
      title: 'Create, read, update, delete',
      body: [
        'Add .eq("id", id) to every update and delete. The policy limits you to your own rows. The filter limits you to one row.',
        '.select().single() after an insert returns the new row with its id.',
      ],
      task: "Run each action. Then try to change Ben's note.",
      Demo: CrudDemo,
      file: 'supabase/crud-demo.tsx',
    },
    {
      title: 'Put it in a screen',
      body: [
        'This is the list from Module 3 with a new data source: loading, error, empty, data and pull to refresh. Load again after each write, so the list matches the server.',
      ],
      code: `
async function add(title: string) {
  const { error } = await supabase.from('notes').insert({ title });
  if (error) setError(error.message);
  else load();
}`,
      task: 'Add a note as Ana. Log in as Ben and look for it.',
      Demo: OpenNotesList,
      file: 'supabase/notes-link.tsx',
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix out loud before you open each one.'],
      Demo: SupabaseMistakes,
      file: 'supabase/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'Which key may go in the app?',
      options: ['The service_role key', 'The secret key', 'The database password', 'The publishable key'],
      answer: 3,
      why: 'It is public by design. Row level security protects the data.',
    },
    {
      question: 'The app gets error 42501 on a new table. What is missing?',
      options: ['The grant to authenticated', 'An internet connection', 'A primary key', 'A call to getSession()'],
      answer: 0,
      why: 'New tables are no longer open to the API by default.',
    },
    {
      question: 'Your list is empty and there is no error. What do you check first?',
      options: ['The font size', 'The row level security policy', 'The package version', 'The app icon'],
      answer: 1,
      why: 'When no policy matches, the server returns zero rows and no error.',
    },
    {
      question: 'A login fails because the password is wrong. What does supabase-js do?',
      options: ['Throws an error', 'Opens the login screen', 'Returns an error for you to check', 'Tries again'],
      answer: 2,
      why: 'Calls return { data, error }. If you ignore error, the user sees nothing.',
    },
    {
      question: 'How does the app move to the tabs after a login?',
      options: [
        'You call router.push in logIn()',
        'The session changes, so Stack.Protected shows the tabs',
        'The user restarts the app',
        'Supabase opens the screen',
      ],
      answer: 1,
      why: 'The guard reads the session from AuthContext.',
    },
  ],
};
