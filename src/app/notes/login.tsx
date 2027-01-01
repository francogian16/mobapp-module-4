import { useState } from 'react';

import { Field } from '@/components/field';
import { Screen } from '@/components/screen';
import { Body, Button, Note, Title } from '@/components/ui';
import { ANA, BEN, PRACTICE_PASSWORD } from '@/lib/practice-server';
import { isConnected, supabase } from '@/lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  async function signUp() {
    setLoading(true);
    const { data, error } = await supabase.auth.signUp({ email: email.trim(), password });
    setLoading(false);
    if (error) setMessage(error.message);
    else if (!data.session) setMessage('Account created. Confirm your email, then log in.');
  }

  async function logIn() {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setLoading(false);
    if (error) setMessage(error.message);
    // No navigation here: the layout reacts to the new session.
  }

  return (
    <Screen>
      <Title>Log in to Notes</Title>
      <Field label="Email" value={email} onChangeText={setEmail} autoCapitalize="none" autoComplete="email" keyboardType="email-address" />
      <Field label="Password" value={password} onChangeText={setPassword} autoCapitalize="none" autoComplete="current-password" secureTextEntry />
      {message !== '' && <Body accessibilityLiveRegion="polite">{message}</Body>}
      <Button label={loading ? 'Please wait' : 'Log in'} disabled={loading} onPress={logIn} />
      <Button label="Sign up" kind="secondary" disabled={loading} onPress={signUp} />
      {!isConnected && (
        <Note title="Practice accounts">
          {ANA} and {BEN}. The password for both is {PRACTICE_PASSWORD}. You can also sign up with a made-up email and
          password.
        </Note>
      )}
    </Screen>
  );
}
