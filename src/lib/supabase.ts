import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import { AppState } from 'react-native';

import { createPracticeServer, PRACTICE_URL } from './practice-server';
import { practiceStorage } from './practice-storage';
import { secureStorage } from './secure-storage';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** False until you fill in .env. Until then the app talks to the practice server. */
export const isConnected = !!url && !!publishableKey;

/** One client for the whole app. Import it from this file everywhere. */
export const supabase = createClient(
  isConnected ? url! : PRACTICE_URL,
  isConnected ? publishableKey! : 'practice-key',
  {
    auth: {
      storage: secureStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
    // In your own project you can delete this line and the practice files.
    global: isConnected ? {} : { fetch: createPracticeServer({ saved: practiceStorage }).fetch },
  },
);

// Refresh tokens only while the app is open.
AppState.addEventListener('change', (state) => {
  if (state === 'active') supabase.auth.startAutoRefresh();
  else supabase.auth.stopAutoRefresh();
});
