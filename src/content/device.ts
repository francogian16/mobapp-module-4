import { DeviceApis } from '@/demos/device/apis';
import { Asking } from '@/demos/device/asking';
import { OpenCamera } from '@/demos/device/camera-link';
import { DeviceMistakes } from '@/demos/device/mistakes';
import { NotificationDemo } from '@/demos/device/notification-demo';
import { PermissionFlow } from '@/demos/device/permission-flow';
import { PositionDemo } from '@/demos/device/position-demo';
import { WatchDemo } from '@/demos/device/watch-demo';
import type { Lesson } from './types';

export const device: Lesson = {
  id: 'device',
  title: 'Camera, location, notifications',
  summary: 'Use the phone, and ask for permission the right way',
  goal: 'Take a photo, read the position, schedule a reminder, and keep the app working when the user says no.',
  deck: 'Expo_APIs_Camera_Location_and_Notifications.pptx',
  steps: [
    {
      title: 'Three features, one pattern',
      body: [
        'Each feature is a package, and each one needs permission. This course uses only what works in Expo Go.',
        'Use a real phone for this lesson.',
      ],
      code: `npx expo install expo-camera expo-location expo-notifications`,
      task: 'See what each package can do.',
      Demo: DeviceApis,
      file: 'device/apis.tsx',
    },
    {
      title: 'The permission flow',
      body: [
        'The phone shows the dialog, and the user can say no. When canAskAgain is false, asking again does nothing. The only way back is Settings.',
        'Design for no first. The app must still work.',
      ],
      task: 'Say no on each phone until it stops asking. This is a pretend dialog.',
      Demo: PermissionFlow,
      file: 'device/permission-flow.tsx',
    },
    {
      title: 'Take a photo',
      body: [
        'permission is null while it loads. Turn on the button only after onCameraReady, because taking a photo earlier fails.',
      ],
      code: `
const [permission, requestPermission] = useCameraPermissions();

<CameraView ref={ref} style={{ flex: 1 }} facing="back"
  onCameraReady={() => setReady(true)} />

const photo = await ref.current?.takePictureAsync();
if (photo) setUri(photo.uri);`,
      task: 'Photograph a receipt. Say no first, if you like.',
      Demo: OpenCamera,
      file: 'device/camera-link.tsx',
    },
    {
      title: 'Camera details',
      body: [
        'The photo is a temporary file. Copy it with expo-file-system or upload it if you need it later.',
        'Only one preview can run at a time, so remove CameraView when its screen is not in front.',
        'In app.json, say why you need the camera. Users see this text in your own builds, not in Expo Go.',
      ],
      code: `
"plugins": [
  ["expo-camera", {
    "cameraPermission": "Used to photograph your receipts."
  }]
]`,
    },
    {
      title: 'Get the position',
      body: [
        'It can take several seconds, so show a loading state. Higher accuracy uses more battery.',
        'getLastKnownPositionAsync answers at once, but the position can be old or null.',
      ],
      code: `
const { status } =
  await Location.requestForegroundPermissionsAsync();
if (status !== 'granted') return null;
const { coords } = await Location.getCurrentPositionAsync({
  accuracy: Location.Accuracy.Balanced,
});`,
      task: 'Compare Lowest and Highest. Look at the accuracy and the time.',
      Demo: PositionDemo,
      file: 'device/position-demo.tsx',
      note: { title: 'Your position stays here', text: 'The app shows it on this screen and does not save or send it.' },
    },
    {
      title: 'Live position',
      body: [
        'watchPositionAsync calls your function when the phone moves. Remove the subscription in the cleanup, or the GPS keeps running.',
        'The user can leave before the GPS starts, so check for that too.',
      ],
      code: `
useEffect(() => {
  let sub: Location.LocationSubscription | undefined;
  let left = false;
  Location.watchPositionAsync(options, onMove).then((s) => {
    if (left) s.remove();
    else sub = s;
  });
  return () => {
    left = true;
    sub?.remove();
  };
}, []);`,
      task: 'Turn it on and walk 10 meters. Then find the city.',
      Demo: WatchDemo,
      file: 'device/watch-demo.tsx',
      note: {
        title: 'Coordinates to address',
        text: 'reverseGeocodeAsync works on Android and iOS. Use it once in a while, not on every update.',
      },
    },
    {
      title: 'Set up notifications',
      body: [
        'The handler decides what happens when a notification arrives while the app is open.',
        'Android needs a channel first. Android 13 and later does not show the permission dialog without one.',
      ],
      code: `
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true, shouldShowList: true,
    shouldPlaySound: false, shouldSetBadge: false,
  }),
});

await Notifications.setNotificationChannelAsync('default', {
  name: 'Reminders',
  importance: Notifications.AndroidImportance.DEFAULT,
});
await Notifications.requestPermissionsAsync();`,
      note: {
        title: 'A warning in the terminal is normal',
        text: 'In Expo Go, expo-notifications warns that push notifications are missing. Local notifications, the ones your app schedules, still work.',
      },
    },
    {
      title: 'Schedule a reminder',
      body: [
        'The trigger says when, and it needs a type. Keep the id that comes back, because you need it to cancel.',
      ],
      code: `
const id = await Notifications.scheduleNotificationAsync({
  content: { title: 'Water the plants' },
  trigger: {
    type: Notifications.SchedulableTriggerInputTypes.DAILY,
    hour: 18, minute: 0,
  },
});
await Notifications.cancelScheduledNotificationAsync(id);`,
      task: 'Schedule one for 5 seconds from now and leave the app. Then schedule a daily one and cancel it.',
      Demo: NotificationDemo,
      file: 'device/notification-demo.tsx',
    },
    {
      title: 'Ask so that people say yes',
      body: [
        'Ask when the user taps the feature. Say why in one line first. Ask only for what you use.',
      ],
      task: 'Will users say yes?',
      Demo: Asking,
      file: 'device/asking.tsx',
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix out loud before you open each one.'],
      Demo: DeviceMistakes,
      file: 'device/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'canAskAgain is false. What can your app do?',
      options: ['Call request again', 'Offer to open Settings', 'Restart the app', 'Nothing at all'],
      answer: 1,
      why: 'The phone will not show the dialog again. Linking.openSettings() is the way back.',
    },
    {
      question: 'When may the user press Take photo?',
      options: ['At once', 'After 3 seconds', 'After the screen has focus', 'After onCameraReady'],
      answer: 3,
      why: 'takePictureAsync fails when the camera is not ready.',
    },
    {
      question: 'What stops watchPositionAsync when the user leaves?',
      options: ['sub.remove() in the effect cleanup', 'Nothing, it stops alone', 'setCoords(undefined)', 'A lower accuracy'],
      answer: 0,
      why: 'Without it the GPS keeps running and uses the battery.',
    },
    {
      question: 'What comes first on Android 13 or later?',
      options: ['Ask for permission', 'Schedule a notification', 'Create a channel', 'Get a push token'],
      answer: 2,
      why: 'The permission dialog appears only after a channel exists.',
    },
    {
      question: 'What is missing in trigger: { seconds: 5 }?',
      options: ['A title', 'The type', 'An id', 'The channel name'],
      answer: 1,
      why: 'Add type: SchedulableTriggerInputTypes.TIME_INTERVAL. Old tutorials leave it out.',
    },
  ],
};
