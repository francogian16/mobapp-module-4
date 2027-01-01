import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Body, Button, Code, Options, Stage } from '@/components/ui';

type Phone = 'iPhone' | 'Android';
type State = { status: 'undetermined' | 'granted' | 'denied'; refusals: number; dialog: boolean; note: string };

const fresh: State = { status: 'undetermined', refusals: 0, dialog: false, note: 'The app has not asked yet.' };

/** A pretend phone, so you can say no as often as you like. */
export function PermissionFlow() {
  const [phone, setPhone] = useState<Phone>('iPhone');
  const [state, setState] = useState<State>(fresh);
  const { status, refusals, dialog, note } = state;
  // iOS asks once. Android usually stops after the second no.
  const canAskAgain = status !== 'denied' || refusals < (phone === 'iPhone' ? 1 : 2);

  const request = () => {
    if (status === 'granted') setState({ ...state, note: 'Already granted. No dialog.' });
    else if (!canAskAgain) setState({ ...state, note: 'No dialog. The phone answered denied for the user.' });
    else setState({ ...state, dialog: true, note: 'The phone shows the dialog, not your app.' });
  };

  return (
    <>
      <Options
        label="Phone"
        options={['iPhone', 'Android']}
        value={phone}
        onChange={(value) => {
          setPhone(value);
          setState(fresh);
        }}
      />
      <Code>{`status:      '${status}'\ncanAskAgain: ${canAskAgain}`}</Code>
      {dialog ? (
        <Stage style={{ gap: 12 }}>
          <Body style={{ fontWeight: '700' }}>Allow this app to use the camera?</Body>
          <View style={styles.row}>
            <Button
              label="Don't allow"
              kind="secondary"
              style={styles.fill}
              onPress={() => setState({ status: 'denied', refusals: refusals + 1, dialog: false, note: 'Denied. Show a message, and keep the app usable.' })}
            />
            <Button
              label="Allow"
              style={styles.fill}
              onPress={() => setState({ ...state, status: 'granted', dialog: false, note: 'Granted. Use the camera.' })}
            />
          </View>
        </Stage>
      ) : (
        <Button label="requestPermission()" onPress={request} />
      )}
      <Body accessibilityLiveRegion="polite">{note}</Body>
      {status === 'denied' && !canAskAgain && (
        <Button
          label="Linking.openSettings(), then turn it on"
          kind="secondary"
          onPress={() => setState({ ...state, status: 'granted', note: 'The user turned it on in Settings. This is the only way back.' })}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: 12 }, fill: { flex: 1 } });
