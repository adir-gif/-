import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Thin key/value persistence wrapper around AsyncStorage. The rest of the app
 * talks to repositories, never to AsyncStorage directly, so this layer can be
 * swapped for SQLite/WatermelonDB in phase 2 without touching feature code.
 */
export const storage = {
  async getItem(key: string): Promise<string | null> {
    try {
      return await AsyncStorage.getItem(key);
    } catch {
      return null;
    }
  },
  async setItem(key: string, value: string): Promise<void> {
    await AsyncStorage.setItem(key, value);
  },
  async removeItem(key: string): Promise<void> {
    await AsyncStorage.removeItem(key);
  },
};
