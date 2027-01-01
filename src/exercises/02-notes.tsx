/**
 * EXERCISE 2: Notes with Supabase (Lesson 2)
 * The list loads and you can add notes. Errors are ignored, and you cannot
 * rename or delete. Follow the TODOs, save, and look at the preview in the app.
 * Check your work in the terminal: npm run check -- 02
 *
 * supabase is a prop here, so the preview and the check can use a practice
 * server. In your own app, import it from '@/lib/supabase'.
 */
import type { SupabaseClient } from '@supabase/supabase-js';
import { useCallback, useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { Button } from '@/components/ui';

type Note = { id: number; title: string };

export function Notes({ supabase }: { supabase: SupabaseClient }) {
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  // TODO 1: add an error state. Set it after every call, and show its message on the screen.

  const load = useCallback(async () => {
    const { data } = await supabase
      .from('notes')
      .select('id, title')
      .order('created_at', { ascending: false });
    setNotes(data ?? []);
  }, [supabase]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load waits for the server before it sets state
    load();
  }, [load]);

  async function add() {
    await supabase.from('notes').insert({ title });
    // TODO 2: when there is no error, clear the input and load the list again.
  }

  // TODO 3: write rename(id). It updates the title of that one note to the text
  //         in the input. Do not forget .eq('id', id). Then clear the input and load.

  // TODO 4: write remove(id). It deletes that one note, then loads.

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
      {notes.map((note) => (
        <View key={note.id} style={styles.row}>
          <Text style={styles.title}>{note.title}</Text>
          {/* TODO 5: add two buttons: label={`Rename ${note.title}`} and label={`Delete ${note.title}`}. */}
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
