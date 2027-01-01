import { Linking, Platform } from 'react-native';

import { Body, Button } from '@/components/ui';

type Props = { canAskAgain: boolean; why: string; askLabel: string; onAsk: () => void };

/** What to show while a permission is missing: why you need it, and the way forward. */
export function PermissionHelp({ canAskAgain, why, askLabel, onAsk }: Props) {
  if (canAskAgain) {
    return (
      <>
        <Body>{why}</Body>
        <Button label={askLabel} onPress={onAsk} />
      </>
    );
  }
  return (
    <>
      <Body>{why} The permission is off, and the phone will not ask again.</Body>
      {Platform.OS === 'web' ? (
        <Body>Allow it in the site settings of your browser, then reload.</Body>
      ) : (
        <Button label="Open Settings" onPress={() => Linking.openSettings()} />
      )}
    </>
  );
}
