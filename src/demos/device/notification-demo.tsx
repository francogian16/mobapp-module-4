import '@/lib/quiet-logs';
import * as Notifications from 'expo-notifications';
import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { PermissionHelp } from '@/components/permission-help';
import { Body, Button, Result, Stage } from '@/components/ui';
import { setupNotifications } from '@/lib/notifications';

type Reminder = { id: string; label: string };
const { SchedulableTriggerInputTypes: Trigger } = Notifications;

export function NotificationDemo() {
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [blocked, setBlocked] = useState(false);
  const [message, setMessage] = useState('');

  if (Platform.OS === 'web') {
    return <Result ok={false}>Scheduled notifications do not work in the browser. Open this step on a phone.</Result>;
  }

  async function schedule(label: string, trigger: Notifications.NotificationTriggerInput) {
    try {
      const { granted, canAskAgain } = await setupNotifications();
      setBlocked(!granted && !canAskAgain);
      if (!granted) return setMessage('No permission, so no reminder.');
      const id = await Notifications.scheduleNotificationAsync({
        content: { title: 'Water the plants', body: label },
        trigger,
      });
      setMessage(`Scheduled: ${label}`);
      // Keep the id. You need it to cancel.
      if (label.includes('day')) setReminders((old) => [...old, { id, label }]);
    } catch (e) {
      setMessage(e instanceof Error ? e.message : 'Could not schedule it.');
    }
  }

  async function cancel(id: string) {
    await Notifications.cancelScheduledNotificationAsync(id);
    setReminders((old) => old.filter((reminder) => reminder.id !== id));
    setMessage('Cancelled.');
  }

  return (
    <>
      <Button label="Remind me in 5 seconds" onPress={() => schedule('In 5 seconds', { type: Trigger.TIME_INTERVAL, seconds: 5 })} />
      <Button
        label="Remind me every day at 6 PM"
        kind="secondary"
        onPress={() => schedule('Every day at 6 PM', { type: Trigger.DAILY, hour: 18, minute: 0 })}
      />
      {message !== '' && <Body accessibilityLiveRegion="polite">{message}</Body>}
      {blocked && <PermissionHelp canAskAgain={false} why="Reminders need notifications." askLabel="" onAsk={() => {}} />}
      {reminders.length > 0 && (
        <Stage style={{ gap: 8 }}>
          {reminders.map((reminder) => (
            <View key={reminder.id} style={styles.row}>
              <Body style={{ flex: 1 }}>{reminder.label}</Body>
              <Button label="Cancel" kind="secondary" onPress={() => cancel(reminder.id)} />
            </View>
          ))}
        </Stage>
      )}
    </>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', alignItems: 'center', gap: 12 } });
