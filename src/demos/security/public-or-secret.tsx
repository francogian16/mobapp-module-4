import { Sorter } from '../shared/sorter';

export function PublicOrSecret() {
  return (
    <Sorter
      question="Can it ship inside the app?"
      options={['Ship it', 'Never']}
      items={[
        { item: 'Supabase publishable key', answer: 'Ship it', why: 'It is made to be public. Row level security protects the data.' },
        { item: 'Supabase service_role key', answer: 'Never', why: 'It ignores every policy.' },
        { item: 'A paid AI API key in EXPO_PUBLIC_AI_KEY', answer: 'Never', why: 'EXPO_PUBLIC_ values are copied into the app file. Call the API from a server.' },
        { item: 'The URL of a public weather API', answer: 'Ship it', why: 'You could show it on a web page.' },
        { item: 'A database connection string', answer: 'Never', why: 'It opens the whole database.' },
        { item: 'An admin test account, hidden in a comment', answer: 'Never', why: 'It is in your Git history, and whatever the app uses can be read from the app file.' },
      ]}
    />
  );
}
