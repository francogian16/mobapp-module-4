import { useState } from 'react';

import { Table } from '@/components/table';
import { Options } from '@/components/ui';

const facts = {
  'expo-camera': [
    ['Does', 'Shows a preview and takes photos'],
    ['In Expo Go', 'Yes, on a real phone'],
    ['Needs your own build', 'Your own text in the permission dialog'],
  ],
  'expo-location': [
    ['Does', 'Current position, live updates, addresses'],
    ['In Expo Go', 'Yes, while the app is open'],
    ['Needs your own build', 'Location in the background'],
  ],
  'expo-notifications': [
    ['Does', 'Reminders'],
    ['In Expo Go', 'Yes, if the app schedules them itself'],
    ['Needs your own build', 'Push notifications from a server'],
  ],
} as const;
type Package = keyof typeof facts;

export function DeviceApis() {
  const [name, setName] = useState<Package>('expo-camera');
  return (
    <>
      <Options label="Package" options={Object.keys(facts) as Package[]} value={name} onChange={setName} />
      <Table rows={facts[name]} />
    </>
  );
}
