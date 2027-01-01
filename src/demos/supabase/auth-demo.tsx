import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Field } from '@/components/field';
import { Button, Code, Toggle } from '@/components/ui';
import { createPracticeClient } from '@/lib/practice-server';

export function AuthDemo() {
  const [{ client, rules }] = useState(() => createPracticeClient());
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const [output, setOutput] = useState('// { data, error } shows here');

  async function call(name: 'signUp' | 'signInWithPassword') {
    setBusy(true);
    Object.assign(rules, { confirmEmail: confirm });
    const { data, error } = await client.auth[name]({ email: email.trim(), password });
    const result = {
      data: {
        user: data.user ? { email: data.user.email } : null,
        session: data.session ? '{ tokens, hidden on purpose }' : null,
      },
      error: error ? { code: error.code, message: error.message } : null,
    };
    setOutput(`// ${name}\n${JSON.stringify(result, null, 2)}`);
    setBusy(false);
  }

  return (
    <>
      <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" autoComplete="off" keyboardType="email-address" />
      <Field label="Password" value={password} onChangeText={setPassword} autoCapitalize="none" autoComplete="off" secureTextEntry />
      <Toggle label="Confirm email is on" value={confirm} onChange={setConfirm} />
      <View style={styles.row}>
        <Button label="Sign up" style={styles.fill} disabled={busy} onPress={() => call('signUp')} />
        <Button label="Log in" kind="secondary" style={styles.fill} disabled={busy} onPress={() => call('signInWithPassword')} />
      </View>
      <Code>{output}</Code>
    </>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 12 }, fill: { flex: 1 } });
