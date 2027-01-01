import { ANA, BEN, createPracticeClient, PRACTICE_PASSWORD } from '../src/lib/practice-server';

// These run against the practice server, so they need no internet.
const logIn = async (client: ReturnType<typeof createPracticeClient>['client'], email: string) => {
  const { error } = await client.auth.signInWithPassword({ email, password: PRACTICE_PASSWORD });
  expect(error).toBeNull();
};
const titles = async (client: ReturnType<typeof createPracticeClient>['client']) =>
  (await client.from('notes').select('title')).data?.map((note) => note.title);

test('the same query gives each user only their own notes', async () => {
  const { client } = createPracticeClient();
  await logIn(client, ANA);
  expect(await titles(client)).toEqual(["Ana's grocery list", "Ana's lab report"]);
  await logIn(client, BEN);
  expect(await titles(client)).toEqual(["Ben's practice schedule"]);
});

test("changing someone else's note does nothing", async () => {
  const { client } = createPracticeClient();
  await logIn(client, ANA);
  const { error } = await client.from('notes').update({ title: 'Hacked' }).eq('id', 3);
  expect(error).toBeNull();
  await logIn(client, BEN);
  expect(await titles(client)).toEqual(["Ben's practice schedule"]);
});

test('without the grant, the error is 42501', async () => {
  const { client } = createPracticeClient({ grant: false });
  await logIn(client, ANA);
  const { data, error } = await client.from('notes').select('title');
  expect(data).toBeNull();
  expect(error?.code).toBe('42501');
});

test('without a policy, the list is empty and there is no error', async () => {
  const { client } = createPracticeClient({ policy: false });
  await logIn(client, ANA);
  const { data, error } = await client.from('notes').select('title');
  expect(data).toEqual([]);
  expect(error).toBeNull();
});
