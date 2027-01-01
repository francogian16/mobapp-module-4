import type { Session } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body, Button, Code, Stage } from '@/components/ui';
import { ANA, createPracticeClient, PRACTICE_PASSWORD } from '@/lib/practice-server';

export function SessionEvents() {
  const [{ client }] = useState(() => createPracticeClient());
  const [session, setSession] = useState<Session | null>(null);
  const [events, setEvents] = useState<string[]>([]);

  useEffect(() => {
    const { data } = client.auth.onAuthStateChange((event, next) => {
      setSession(next);
      setEvents((old) => [...old, `${event}: ${next ? 'session' : 'null'}`].slice(-6));
    });
    return () => data.subscription.unsubscribe();
  }, [client]);

  return (
    <>
      <View style={styles.row}>
        <Button
          label="Log in"
          style={styles.fill}
          disabled={!!session}
          onPress={() => client.auth.signInWithPassword({ email: ANA, password: PRACTICE_PASSWORD })}
        />
        <Button label="Log out" style={styles.fill} disabled={!session} onPress={() => client.auth.signOut()} />
      </View>
      <Button label="Refresh the token" kind="secondary" disabled={!session} onPress={() => client.auth.refreshSession()} />
      <Stage style={{ gap: 4 }}>
        <Body>Header: {session ? session.user.email : 'Log in'}</Body>
        <Body>Profile: {session ? 'Your account' : 'Please log in first'}</Body>
      </Stage>
      <Code>{events.join('\n') || '// events show here'}</Code>
    </>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 12 }, fill: { flex: 1 } });
