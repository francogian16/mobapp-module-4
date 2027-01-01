import { useState } from 'react';

import { Table } from '@/components/table';
import { Options } from '@/components/ui';

const facts = {
  Supabase: [
    ['Database', 'Postgres: tables, SQL, relations'],
    ['Access rules', 'Row level security, in SQL'],
    ['Login', 'Email, phone, Google and others'],
    ['Package', '@supabase/supabase-js'],
    ['Free plan', '2 projects. Pauses after 1 week without use'],
    ['This course', 'Used in the examples'],
  ],
  Firebase: [
    ['Database', 'Firestore: documents in collections'],
    ['Access rules', 'Security Rules, their own syntax'],
    ['Login', 'Email, phone, Google and others'],
    ['Package', 'firebase'],
    ['Free plan', 'Spark plan with usage limits'],
    ['This course', 'Allowed for the graded task'],
  ],
} as const;

export function BackendChoice() {
  const [service, setService] = useState<'Supabase' | 'Firebase'>('Supabase');
  return (
    <>
      <Options label="Service" options={['Supabase', 'Firebase']} value={service} onChange={setService} />
      <Table rows={facts[service]} />
    </>
  );
}
