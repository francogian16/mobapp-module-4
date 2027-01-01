import { Stack } from 'expo-router';
import { ActivityIndicator } from 'react-native';

import { colors } from '@/constants/theme';
import { AuthProvider, useAuth } from '@/context/AuthContext';

/**
 * In your own app, AuthProvider goes in src/app/_layout.tsx. Here only the Notes
 * app needs a login, so the lessons stay open to everyone.
 */
export default function NotesLayout() {
  return (
    <AuthProvider>
      <NotesNavigator />
    </AuthProvider>
  );
}

function NotesNavigator() {
  const { session, loading } = useAuth();
  // Without this, the login screen flashes while the saved session loads.
  if (loading) return <ActivityIndicator accessibilityLabel="Loading" color={colors.green} style={{ flex: 1 }} />;
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="index" />
      </Stack.Protected>
      <Stack.Protected guard={!session}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}
