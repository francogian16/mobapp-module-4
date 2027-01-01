import AsyncStorage from '@react-native-async-storage/async-storage';

import type { PracticeData } from './practice-server';
import { secureStorage } from './secure-storage';

const ACCOUNTS = 'practice-accounts';
const NOTES = 'practice-notes';

/** Keeps the practice server's data: accounts in secure storage, notes in AsyncStorage. */
export const practiceStorage = {
  async load(): Promise<PracticeData | null> {
    const [accounts, notes] = await Promise.all([secureStorage.getItem(ACCOUNTS), AsyncStorage.getItem(NOTES)]);
    return accounts && notes ? { accounts: JSON.parse(accounts), notes: JSON.parse(notes) } : null;
  },
  async save({ accounts, notes }: PracticeData) {
    await secureStorage.setItem(ACCOUNTS, JSON.stringify(accounts));
    await AsyncStorage.setItem(NOTES, JSON.stringify(notes));
  },
};
