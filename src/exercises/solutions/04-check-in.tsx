import * as Location from 'expo-location';
import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';

export function CheckIn() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [blocked, setBlocked] = useState(false);

  async function checkIn() {
    setLoading(true);
    setMessage('');
    try {
      const { granted, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      setBlocked(!granted && !canAskAgain);
      if (!granted) {
        setMessage('You can still check in at the front desk.');
        return;
      }
      const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      setMessage(`Checked in at ${coords.latitude.toFixed(4)}, ${coords.longitude.toFixed(4)}`);
    } catch {
      setMessage('Could not find you. Try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Your position is used once, to check you in to class.</Text>
      <Button label={loading ? 'Finding you...' : 'Check in'} disabled={loading} onPress={checkIn} />
      {message !== '' && <Text style={styles.text}>{message}</Text>}
      {blocked && <Button label="Open Settings" kind="secondary" onPress={() => Linking.openSettings()} />}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 12 },
  text: { fontSize: 16, lineHeight: 24, color: '#1A2E24' },
});
