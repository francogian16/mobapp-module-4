import { useState } from 'react';

import { Body, Button, Code, Options, Result, Stage } from '@/components/ui';
import { ANA, createPracticeClient, PRACTICE_PASSWORD } from '@/lib/practice-server';

type Note = { id: number; title: string };
const actions = ['Read', 'Create', 'Update', 'Delete', "Update Ben's note"] as const;
type Action = (typeof actions)[number];

const BENS_NOTE = 3;
const code: Record<Action, string> = {
  Read: `supabase.from('notes').select('id, title')\n  .order('created_at', { ascending: false })`,
  Create: `supabase.from('notes').insert({ title: 'New note' })\n  .select().single()`,
  Update: `supabase.from('notes').update({ title: 'Changed' })\n  .eq('id', id)`,
  Delete: `supabase.from('notes').delete()\n  .eq('id', id)`,
  "Update Ben's note": `supabase.from('notes').update({ title: 'Hacked' })\n  .eq('id', ${BENS_NOTE})`,
};

export function CrudDemo() {
  const [{ client }] = useState(() => createPracticeClient());
  const [action, setAction] = useState<Action>('Read');
  const [notes, setNotes] = useState<Note[]>();
  const [result, setResult] = useState<{ data: unknown; error: string | null }>();
  const [busy, setBusy] = useState(false);

  async function run() {
    setBusy(true);
    await client.auth.signInWithPassword({ email: ANA, password: PRACTICE_PASSWORD });
    const table = () => client.from('notes');
    const read = () => table().select('id, title').order('created_at', { ascending: false });
    // Update and Delete use the note at the top of the list.
    const id = (notes ?? (await read()).data ?? [])[0]?.id ?? 0;
    const { data, error } = await {
      Read: read,
      Create: () => table().insert({ title: 'New note' }).select().single(),
      Update: () => table().update({ title: 'Changed' }).eq('id', id),
      Delete: () => table().delete().eq('id', id),
      "Update Ben's note": () => table().update({ title: 'Hacked' }).eq('id', BENS_NOTE),
    }[action]();
    setResult({ data, error: error?.message ?? null });
    // Reload after a write, so the list matches the server.
    setNotes((await read()).data ?? []);
    setBusy(false);
  }

  return (
    <>
      <Options
        label="Action (you are Ana)"
        options={actions}
        value={action}
        onChange={(value) => {
          setAction(value);
          setResult(undefined);
        }}
      />
      <Code>{code[action]}</Code>
      <Button label={busy ? 'Waiting...' : 'Run it'} disabled={busy} onPress={run} />
      {result && <Code>{JSON.stringify(result, null, 2)}</Code>}
      {result && action === "Update Ben's note" && (
        <Result ok>No error, and nothing changed. For Ana, row 3 does not exist.</Result>
      )}
      {notes && (
        <Stage style={{ gap: 4 }}>
          <Body style={{ fontWeight: '700' }}>{"Ana's notes on the server"}</Body>
          {notes.length === 0 && <Body>None left. Create one.</Body>}
          {notes.map((note) => (
            <Body key={note.id}>
              {note.id}. {note.title}
            </Body>
          ))}
        </Stage>
      )}
    </>
  );
}
