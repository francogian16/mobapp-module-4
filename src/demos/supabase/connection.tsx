import { Result } from '@/components/ui';
import { isConnected } from '@/lib/supabase';

export function Connection() {
  return (
    <Result ok>
      {isConnected
        ? 'This app found your .env. The Notes app uses your own Supabase project.'
        : 'No .env yet, so this app uses a practice server on your phone. Everything in this lesson still works.'}
    </Result>
  );
}
