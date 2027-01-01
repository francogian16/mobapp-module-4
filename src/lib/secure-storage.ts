import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * The three functions Supabase needs, over expo-secure-store (Lesson 3).
 * expo-secure-store does not run in the browser, so the web version uses
 * localStorage. That is not encrypted: use the web only to look at layouts.
 */
export const secureStorage =
  Platform.OS === 'web'
    ? {
        getItem: async (key: string) => localStorage.getItem(key),
        setItem: async (key: string, value: string) => localStorage.setItem(key, value),
        removeItem: async (key: string) => localStorage.removeItem(key),
      }
    : {
        getItem: (key: string) => SecureStore.getItemAsync(key),
        setItem: (key: string, value: string) => SecureStore.setItemAsync(key, value),
        removeItem: (key: string) => SecureStore.deleteItemAsync(key),
      };
