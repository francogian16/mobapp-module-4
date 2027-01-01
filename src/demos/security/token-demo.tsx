import type { Session } from '@supabase/supabase-js';
import { useState } from 'react';

import { Button, Code, Options, Result } from '@/components/ui';
import { ANA, createPracticeClient, PRACTICE_PASSWORD, readToken } from '@/lib/practice-server';

export function TokenDemo() {
  const [session, setSession] = useState<Session | null>(null);
  const [part, setPart] = useState<'Access token' | 'Refresh token'>('Access token');
  const [decoded, setDecoded] = useState(false);

  async function logIn() {
    const { client } = createPracticeClient();
    const { data } = await client.auth.signInWithPassword({ email: ANA, password: PRACTICE_PASSWORD });
    setSession(data.session);
  }

  if (!session) return <Button label="Log in as Ana" onPress={logIn} />;

  const claims = readToken(session.access_token);
  return (
    <>
      <Options label="Part of the session" options={['Access token', 'Refresh token']} value={part} onChange={setPart} />
      {part === 'Access token' ? (
        <>
          <Code>{session.access_token.split('.').join('\n.\n')}</Code>
          <Button label={decoded ? 'Hide' : 'Decode the middle part'} kind="secondary" onPress={() => setDecoded(!decoded)} />
          {decoded && (
            <>
              <Code>{JSON.stringify({ ...claims, exp: new Date((claims?.exp ?? 0) * 1000).toLocaleTimeString() }, null, 2)}</Code>
              <Result ok={false}>No password was needed. A token is encoded, not encrypted.</Result>
            </>
          )}
        </>
      ) : (
        <>
          <Code>{session.refresh_token}</Code>
          <Result ok={false}>
            This one gets new access tokens, so it is worth more to a thief. It works until the user signs out.
          </Result>
        </>
      )}
    </>
  );
}
