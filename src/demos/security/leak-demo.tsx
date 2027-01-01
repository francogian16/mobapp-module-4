import { useState } from 'react';

import { Body, Button, Code, Options, Result } from '@/components/ui';
import { ANA, createPracticeClient, PRACTICE_PASSWORD } from '@/lib/practice-server';

/** Two pretend files on a phone: what each storage leaves behind for someone who copies it. */
export function LeakDemo() {
  const [storage, setStorage] = useState<'AsyncStorage' | 'expo-secure-store'>('AsyncStorage');
  const [token, setToken] = useState('');

  async function logIn() {
    const { client } = createPracticeClient();
    const { data } = await client.auth.signInWithPassword({ email: ANA, password: PRACTICE_PASSWORD });
    setToken(data.session?.access_token ?? '');
  }

  const safe = storage === 'expo-secure-store';
  return (
    <>
      <Options
        label="Supabase saves the session in"
        options={['AsyncStorage', 'expo-secure-store']}
        value={storage}
        onChange={(value) => {
          setStorage(value);
          setToken('');
        }}
      />
      <Button label="Log in as Ana" onPress={logIn} />
      {token !== '' && (
        <>
          <Body>Someone copies the files from the phone and opens them:</Body>
          <Code>
            {safe
              ? 'session = 9f 3a c1 07 e2 5b 88 d4 ...\n// encrypted. The key stays in the Keychain or Keystore.'
              : `session = {\n  "access_token": "${token.slice(0, 40)}...",\n  "refresh_token": "practice-refresh-...",\n  "user": { "email": "${ANA}" }\n}`}
          </Code>
          <Result ok={safe}>
            {safe ? 'They cannot use this.' : 'They can paste these tokens into their own app and become Ana.'}
          </Result>
        </>
      )}
    </>
  );
}
