import { LogBox } from 'react-native';

// In Expo Go, importing expo-notifications warns that remote push is missing. This
// course uses only local notifications, so keep that warning off the phone screen.
// You still see it in the terminal.
LogBox.ignoreLogs([/expo-notifications/]);
