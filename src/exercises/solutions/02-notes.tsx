import type { PostgrestError, SupabaseClient } from '@supabase/supabase-js';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/ui';

type Note = { id: number; title: string };

export function Notes({ supabase }: { supabase: SupabaseClient }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    const { data, error } = await supabase
      .from('notes')
      .select('id, title')
      .order('created_at', { ascending: false });
    setError(error?.message ?? '');
    setNotes(data ?? []);
  }, [supabase]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load waits for the server before it sets state
    load();
  }, [load]);

  /** After a write: show the error, or match the server again. */
  async function finish(error: PostgrestError | null) {
    if (error) return setError(error.message);
    await load();
  }

  async function add() {
    const { error } = await supabase.from('notes').insert({ title });
    if (!error) setTitle('');
    await finish(error);
  }

  async function rename(id: number) {
    const { error } = await supabase.from('notes').update({ title }).eq('id', id);
    if (!error) setTitle('');
    await finish(error);
  }

  async function remove(id: number) {
    const { error } = await supabase.from('notes').delete().eq('id', id);
    await finish(error);
  }

  return (
    <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
      <TextInput
        accessibilityLabel="Title"
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />
      <Button label="Add" onPress={add} />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      {notes.map((note) => (
        <View key={note.id} style={styles.row}>
          <Text style={styles.title}>{note.title}</Text>
          <Button label={`Rename ${note.title}`} kind="secondary" onPress={() => rename(note.id)} />
          <Button label={`Delete ${note.title}`} kind="secondary" onPress={() => remove(note.id)} />
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 12 },
  input: { minHeight: 48, paddingHorizontal: 12, fontSize: 16, borderWidth: 1, borderColor: '#2D6A4F', borderRadius: 8 },
  row: { gap: 8, paddingVertical: 12, borderTopWidth: 1, borderTopColor: '#B7DCC5' },
  title: { fontSize: 16, fontWeight: 'bold', color: '#1A4731' },
  error: { fontSize: 16, color: '#A63D24' },
});
