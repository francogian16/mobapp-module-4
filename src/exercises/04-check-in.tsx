/**
 * EXERCISE 4: Check in with your position (Lesson 4)
 * Follow the TODOs, save, and look at the preview in the app.
 * Check your work in the terminal: npm run check -- 04
 */
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';

// TODO 1: import * as Location from 'expo-location', and Linking from react-native.

export function CheckIn() {
  const [message, setMessage] = useState('');
  // TODO 2: add a loading state. While it is true, the button says "Finding you..." and is disabled.
  // TODO 3: add a blocked state for when the phone will not ask again.

  async function checkIn() {
    // TODO 4: ask for foreground permission. Ask here, when the user taps, not when the screen opens.
    // TODO 5: not granted? Show "You can still check in at the front desk."
    //         If canAskAgain is false, set blocked too. Then stop.
    // TODO 6: granted? Get the current position and show it like this:
    //         Checked in at 13.9411, 121.1631   (toFixed(4) gives 4 decimals)
    // TODO 7: put it in try/catch. If it fails, show "Could not find you. Try again."
    //         Set loading back to false in finally.
    setMessage('Not built yet');
  }

  return (
    <View style={styles.screen}>
      <Text style={styles.text}>Your position is used once, to check you in to class.</Text>
      <Button label="Check in" onPress={checkIn} />
      {message !== '' && <Text style={styles.text}>{message}</Text>}
      {/* TODO 8: when blocked, show a button "Open Settings" that calls Linking.openSettings(). */}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 12 },
  text: { fontSize: 16, lineHeight: 24, color: '#1A2E24' },
});
