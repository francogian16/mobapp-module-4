import * as Location from 'expo-location';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { Body, Button, Caption, Result, Stage, Toggle } from '@/components/ui';

export function WatchDemo() {
  const [on, setOn] = useState(false);
  return (
    <>
      <Toggle label="Show the live position" value={on} onChange={setOn} />
      {on ? <LivePosition /> : <Caption>The component is gone, so its cleanup stopped the GPS.</Caption>}
    </>
  );
}

function LivePosition() {
  const [coords, setCoords] = useState<Location.LocationObjectCoords>();
  const [updates, setUpdates] = useState(0);
  const [place, setPlace] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let sub: Location.LocationSubscription | undefined;
    let left = false;
    async function start() {
      const { granted } = await Location.requestForegroundPermissionsAsync();
      if (!granted) throw new Error('No permission.');
      const started = await Location.watchPositionAsync(
        { accuracy: Location.Accuracy.High, distanceInterval: 10 },
        (location) => {
          setCoords(location.coords);
          setUpdates((n) => n + 1);
        },
      );
      // The user can leave before the GPS starts. Then stop it right here.
      if (left) started.remove();
      else sub = started;
    }
    start().catch((e: Error) => setError(e.message));
    return () => {
      left = true;
      sub?.remove();
    };
  }, []);

  async function findPlace() {
    if (!coords) return;
    if (Platform.OS === 'web') return setPlace('Addresses work only on Android and iOS.');
    try {
      const [found] = await Location.reverseGeocodeAsync(coords);
      // Any field can be null.
      setPlace(found?.city ?? found?.region ?? 'Unknown place');
    } catch {
      setPlace('Could not look up the address.');
    }
  }

  if (error) return <Result ok={false}>{error}</Result>;
  return (
    <>
      <Stage>
        <Body>{coords ? `${coords.latitude.toFixed(5)}, ${coords.longitude.toFixed(5)}` : 'Waiting for the first position...'}</Body>
        <Body>Updates: {updates}</Body>
        {place !== '' && <Body>Place: {place}</Body>}
      </Stage>
      <Button label="Find the city" kind="secondary" disabled={!coords} onPress={findPlace} />
    </>
  );
}
