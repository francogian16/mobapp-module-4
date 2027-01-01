import { Sorter } from '../shared/sorter';

const places = ['useState', 'AsyncStorage', 'expo-sqlite', 'expo-secure-store', 'Your backend'] as const;

export function WhereData() {
  return (
    <Sorter
      question="Where should it live?"
      options={places}
      items={[
        { item: 'The Supabase session', answer: 'expo-secure-store', why: 'Whoever has the tokens can act as the user.' },
        { item: 'Dark or light theme', answer: 'AsyncStorage', why: 'It must survive a restart, and nobody is harmed if it leaks.' },
        { item: 'Is the menu open?', answer: 'useState', why: 'The screen needs it only right now.' },
        { item: '5,000 rows to read offline', answer: 'expo-sqlite', why: 'It handles many rows. Its file is not encrypted by default.' },
        { item: "Notes that follow the user to a new phone", answer: 'Your backend', why: 'Everything else stays on one device.' },
      ]}
    />
  );
}
