import { AppData } from '@/models/types';
import { storage } from './storage';
import { emptyAppData, migrate } from './migrations';

const STORAGE_KEY = 'cairn/appData/v1';

/**
 * The repository owns reading/writing the whole AppData blob. Stores call
 * `load()` once on launch and `save()` after each mutation. Writes are
 * debounced by the caller (stores persist their own slice through `saveData`).
 */
export const repository = {
  async load(): Promise<AppData> {
    const raw = await storage.getItem(STORAGE_KEY);
    if (!raw) return emptyAppData();
    try {
      return migrate(JSON.parse(raw));
    } catch {
      // Corrupt JSON — start fresh rather than crash. (Phase 2: back up the blob.)
      return emptyAppData();
    }
  },

  async save(data: AppData): Promise<void> {
    await storage.setItem(STORAGE_KEY, JSON.stringify(data));
  },

  async clear(): Promise<void> {
    await storage.removeItem(STORAGE_KEY);
  },
};
