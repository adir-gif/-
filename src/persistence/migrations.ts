import { AppData, Settings } from '@/models/types';

/** Bump when the persisted shape changes; add a migration step below. */
export const CURRENT_SCHEMA_VERSION = 1;

export const defaultSettings: Settings = {
  locale: 'en',
  followSystemLocale: true,
  themePreference: 'system',
  reducedMotion: false,
  remindersEnabled: false,
  hasOnboarded: false,
};

export function emptyAppData(): AppData {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    user: null,
    identities: [],
    habits: [],
    completions: [],
    reflections: [],
    settings: { ...defaultSettings },
  };
}

/**
 * Forward-migrate persisted data to the current schema version. Each `case`
 * upgrades from version N to N+1; cases fall through so old data is brought
 * fully up to date in one pass.
 */
export function migrate(raw: any): AppData {
  if (!raw || typeof raw !== 'object') return emptyAppData();
  let data = raw as AppData;
  let version = typeof data.schemaVersion === 'number' ? data.schemaVersion : 0;

  /* eslint-disable no-fallthrough */
  switch (version) {
    case 0:
      // v0 → v1: ensure every settings key exists (older builds may lack some).
      data = { ...data, settings: { ...defaultSettings, ...(data.settings ?? {}) } };
      version = 1;
    // case 1: <next migration goes here>
  }
  /* eslint-enable no-fallthrough */

  // Defensive defaults so a partial/corrupt blob never crashes hydration.
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    user: data.user ?? null,
    identities: data.identities ?? [],
    habits: data.habits ?? [],
    completions: data.completions ?? [],
    reflections: data.reflections ?? [],
    settings: { ...defaultSettings, ...(data.settings ?? {}) },
  };
}
