import { Fixes } from '../shared/fixes';

export function SupabaseMistakes() {
  return (
    <Fixes
      items={[
        ['The secret or service_role key is in the app', 'It ignores every policy. Only the publishable key goes in the app.'],
        ['Row level security is off "for now"', 'Anyone with the app can read every row. Turn it on and write a policy before you add data.'],
        ['Error 42501: permission denied', 'Add the grant to authenticated. Older tutorials leave it out.'],
        ['The list is empty and there is no error', 'Row level security is on but no policy matches. Check the role and the condition.'],
        ['Nothing happens and nothing crashes', 'Supabase calls do not throw. Check error after every call and show a message.'],
        ['.env is on GitHub', 'Add .env to .gitignore and commit .env.example with empty values.'],
        ['Sign-up waits for an email that never comes', 'The built-in service sends only 2 emails an hour. For class, turn off Confirm email.'],
      ]}
    />
  );
}
