import './quiet-logs';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// How a notification looks while the app is open.
if (Platform.OS !== 'web') {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: false,
      shouldSetBadge: false,
    }),
  });
}

/** Asks for permission. Call it when the user turns on a reminder, not at launch. */
export async function setupNotifications() {
  // Android 13 and later asks only after a channel exists, so create it first.
  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'Reminders',
      // eslint-disable-next-line import/namespace -- it exists, but the linter cannot see it in this package
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }
  return Notifications.requestPermissionsAsync();
}
