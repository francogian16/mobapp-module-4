import { Fixes } from '../shared/fixes';

export function DeviceMistakes() {
  return (
    <Fixes
      items={[
        ['You test the camera on an emulator', 'Use a real phone.'],
        ['takePictureAsync fails right after the screen opens', 'Keep the button disabled until onCameraReady.'],
        ['The app asks for everything at launch', 'Ask when the user taps the feature, and say why.'],
        ['There is no plan for "denied"', 'Show a message and offer Linking.openSettings().'],
        ['The battery drains after leaving the map', 'watchPositionAsync is still running. Call sub.remove() in the cleanup.'],
        ['The trigger is { seconds: 5 }', 'That is the old format. Add type: SchedulableTriggerInputTypes.TIME_INTERVAL.'],
        ['Push notifications do not arrive in Expo Go', 'Local notifications work there. Push needs a development build.'],
      ]}
    />
  );
}
