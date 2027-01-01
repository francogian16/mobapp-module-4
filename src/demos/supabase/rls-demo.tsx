import { useState } from 'react';

import { Body, Button, Code, Options, Result, Toggle } from '@/components/ui';
import { ANA, BEN, createPracticeClient, PRACTICE_PASSWORD } from '@/lib/practice-server';

type Answer = { rows: { title: string }[] | null; code?: string; message?: string };
const users = ['Ana', 'Ben', 'Not logged in'] as const;

export function RlsDemo() {
  const [server] = useState(() => createPracticeClient());
  const [user, setUser] = useState<(typeof users)[number]>('Ana');
  const [grant, setGrant] = useState(true);
  const [rls, setRls] = useState(true);
  const [policy, setPolicy] = useState(true);
  const [busy, setBusy] = useState(false);
  const [answer, setAnswer] = useState<Answer>();

  // Clears the old answer, so you have to run the query again.
  const change =
    <T,>(set: (value: T) => void) =>
    (value: T) => {
      set(value);
      setAnswer(undefined);
    };

  async function run() {
    setBusy(true);
    Object.assign(server.rules, { grant, rls, policy });
    const { auth } = server.client;
    if (user === 'Not logged in') await auth.signOut();
    else await auth.signInWithPassword({ email: user === 'Ana' ? ANA : BEN, password: PRACTICE_PASSWORD });
    const { data, error } = await server.client.from('notes').select('title');
    setAnswer({ rows: data, code: error?.code, message: error?.message });
    setBusy(false);
  }

  return (
    <>
      <Options label="Who is asking" options={users} value={user} onChange={change(setUser)} />
      <Toggle label="grant to authenticated" value={grant} onChange={change(setGrant)} />
      <Toggle label="enable row level security" value={rls} onChange={change(setRls)} />
      <Toggle label="create policy" value={policy} onChange={change(setPolicy)} />
      <Code>{`supabase.from('notes').select('title')`}</Code>
      <Button label={busy ? 'Asking...' : 'Run the query'} disabled={busy} onPress={run} />
      {answer && <Explain answer={answer} rls={rls} user={user} />}
    </>
  );
}

function Explain({ answer, rls, user }: { answer: Answer; rls: boolean; user: string }) {
  if (!answer.rows) {
    return (
      <Result ok={user === 'Not logged in'}>
        Error {answer.code}: {answer.message}.{' '}
        {user === 'Not logged in' ? 'Good: strangers get nothing.' : 'The grant is missing.'}
      </Result>
    );
  }
  return (
    <>
      {answer.rows.map((row) => (
        <Body key={row.title}>{row.title}</Body>
      ))}
      <Result ok={rls && answer.rows.length > 0}>
        {!rls
          ? `${user} can read everyone's notes.`
          : answer.rows.length === 0
            ? 'An empty list and no error. No policy lets these rows through.'
            : `${user} gets only their own notes. The query did not change.`}
      </Result>
    </>
  );
}
