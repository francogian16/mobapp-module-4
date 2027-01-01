import { render, screen, userEvent } from '@testing-library/react-native';

import { ANA, createPracticeClient, PRACTICE_PASSWORD } from '@/lib/practice-server';
import { Notes } from '@exercises/02-notes';

async function open() {
  const server = createPracticeClient();
  await server.client.auth.signInWithPassword({ email: ANA, password: PRACTICE_PASSWORD });
  await render(<Notes supabase={server.client} />);
  await screen.findByText("Ana's lab report");
  return { ...server, user: userEvent.setup() };
}
const title = () => screen.getByLabelText('Title');

test('a new note appears in the list, and the input is cleared', async () => {
  const { user } = await open();
  await user.type(title(), 'Buy rice');
  await user.press(screen.getByRole('button', { name: 'Add' }));
  expect(await screen.findByText('Buy rice')).toBeOnTheScreen();
  expect(title()).toHaveDisplayValue('');
});

test('shows a message when adding fails', async () => {
  const { user } = await open();
  await user.press(screen.getByRole('button', { name: 'Add' })); // an empty title breaks the check
  expect(await screen.findByText(/check constraint/)).toBeOnTheScreen();
});

test('renames one note', async () => {
  const { user } = await open();
  await user.type(title(), 'Chemistry report');
  await user.press(screen.getByRole('button', { name: "Rename Ana's lab report" }));
  expect(await screen.findByText('Chemistry report')).toBeOnTheScreen();
  expect(screen.queryByText("Ana's lab report")).toBeNull();
  expect(screen.getByText("Ana's grocery list")).toBeOnTheScreen();
});

test('deletes one note', async () => {
  const { user, client } = await open();
  await user.press(screen.getByRole('button', { name: "Delete Ana's lab report" }));
  await screen.findByText("Ana's grocery list");
  const { data } = await client.from('notes').select('title');
  expect(data).toEqual([{ title: "Ana's grocery list" }]);
});

test('shows a message when loading fails', async () => {
  const { client } = createPracticeClient({ grant: false });
  await client.auth.signInWithPassword({ email: ANA, password: PRACTICE_PASSWORD });
  await render(<Notes supabase={client} />);
  expect(await screen.findByText(/permission denied/)).toBeOnTheScreen();
});
