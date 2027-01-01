import { Checklist } from '../shared/checklist';

export function SecurityChecklist() {
  return (
    <Checklist
      id="checklist-security"
      items={[
        ['Tokens are in SecureStore', 'The Supabase client uses the secureStorage adapter.'],
        ['Row level security is on for every table', 'There is also a grant to authenticated. Test with two accounts.'],
        ['Only the publishable key is in the app', 'The secret key is not in the repository or the app.'],
        ['.env is not on GitHub', 'Open your repository in the browser and look.'],
        ['Input is validated twice', 'In the form for the user, in the database for safety.'],
        ['No tokens in the logs', 'Remove every console.log that prints a session.'],
        ['Log out works', 'The session is still gone after a restart.'],
        ['New packages were checked', 'Installed with npx expo install.'],
      ]}
    />
  );
}
