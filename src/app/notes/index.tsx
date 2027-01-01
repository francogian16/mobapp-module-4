import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ErrorView } from '@/components/ErrorView';
import { Field } from '@/components/field';
import { Body, Button, Caption } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { useAuth } from '@/context/AuthContext';
import { isConnected, supabase } from '@/lib/supabase';

type Note = { id: number; title: string };

export default function Notes() {
  const { session } = useAuth();
  const insets = useSafeAreaInsets();
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [addError, setAddError] = useState('');

  const load = useCallback(async () => {
    // No user id in this query. Row level security returns only your rows.
    const { data, error } = await supabase
      .from('notes')
      .select('id, title')
      .order('created_at', { ascending: false });
    setError(error?.message ?? null);
    if (data) setNotes(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- load waits for the server before it sets state
    load();
  }, [load]);

  const reload = () => {
    setLoading(true);
    load();
  };

  async function add() {
    const { error } = await supabase.from('notes').insert({ title: title.trim() });
    setAddError(error?.message ?? '');
    if (error) return;
    setTitle('');
    reload();
  }

  return (
    <FlatList
      data={error ? [] : notes}
      keyExtractor={(note) => String(note.id)}
      refreshing={loading && notes.length > 0}
      onRefresh={reload}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + spacing.lg }]}
      ListHeaderComponent={
        <View style={styles.header}>
          <Body>Logged in as {session?.user.email}</Body>
          <Caption>{isConnected ? 'Saved in your Supabase project.' : 'Saved on the practice server on this phone.'}</Caption>
          <Button label="Log out" kind="secondary" onPress={() => supabase.auth.signOut()} />
          <Field label="New note" value={title} onChangeText={setTitle} error={addError} maxLength={100} onSubmitEditing={add} />
          <Button label="Add note" disabled={title.trim() === ''} onPress={add} />
        </View>
      }
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Body>{item.title}</Body>
        </View>
      )}
      ListEmptyComponent={
        error ? (
          <ErrorView message={error} onRetry={reload} />
        ) : loading ? (
          <ActivityIndicator accessibilityLabel="Loading notes" color={colors.green} />
        ) : (
          <Body>No notes yet. Add the first one above.</Body>
        )
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.md, width: '100%', maxWidth: 720, alignSelf: 'center' },
  header: { gap: 12, marginBottom: spacing.md },
  row: { minHeight: 48, justifyContent: 'center', paddingVertical: 12, borderTopWidth: 1, borderTopColor: colors.border },
});
