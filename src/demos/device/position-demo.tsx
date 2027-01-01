import * as Location from 'expo-location';
import { useState } from 'react';

import { PermissionHelp } from '@/components/permission-help';
import { Table } from '@/components/table';
import { Button, Options, Result } from '@/components/ui';

const levels = ['Lowest', 'Low', 'Balanced', 'High', 'Highest'] as const;
type Level = (typeof levels)[number];
type Found = { coords: Location.LocationObjectCoords; seconds: string };

export function PositionDemo() {
  const [level, setLevel] = useState<Level>('Balanced');
  const [busy, setBusy] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [error, setError] = useState('');
  const [found, setFound] = useState<Found>();

  async function find() {
    setBusy(true);
    setError('');
    setFound(undefined);
    try {
      const { granted, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      setBlocked(!granted && !canAskAgain);
      if (!granted) {
        setError('No permission, so no position. The rest of the app still works.');
        return;
      }
      const start = Date.now();
      const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy[level] });
      setFound({ coords, seconds: ((Date.now() - start) / 1000).toFixed(1) });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not get a position.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Options label="Accuracy" options={levels} value={level} onChange={setLevel} />
      <Button label={busy ? 'Finding you...' : 'Get my position'} disabled={busy} onPress={find} />
      {error !== '' && <Result ok={false}>{error}</Result>}
      {blocked && <PermissionHelp canAskAgain={false} why="Your position is shown on this screen only." askLabel="" onAsk={find} />}
      {found && (
        <Table
          rows={[
            ['Latitude', found.coords.latitude.toFixed(5)],
            ['Longitude', found.coords.longitude.toFixed(5)],
            ['Accuracy', found.coords.accuracy === null ? 'Unknown' : `about ${Math.round(found.coords.accuracy)} m`],
            ['Took', `${found.seconds} s`],
          ]}
        />
      )}
    </>
  );
}
