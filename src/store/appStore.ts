import { create } from 'zustand';
import {
  AppData,
  Habit,
  Identity,
  Reflection,
  Settings,
} from '@/models/types';
import { repository } from '@/persistence/repository';
import { emptyAppData } from '@/persistence/migrations';
import { buildSeed } from '@/persistence/seed';
import { createId } from '@/utils/ids';
import { today } from '@/utils/date';

/**
 * Single source of truth. We keep the whole AppData blob in one Zustand store
 * (rather than four cross-writing stores) so persistence stays atomic and
 * consistent. Domain-grouped selector hooks live in `selectors.ts`.
 */
interface AppState extends AppData {
  hydrated: boolean;

  hydrate: () => Promise<void>;

  // Identity
  addIdentity: (statement: string) => Identity;

  // Habits
  addHabit: (input: NewHabitInput) => Habit;
  updateHabit: (id: string, patch: Partial<Habit>) => void;
  archiveHabit: (id: string) => void;
  deleteHabit: (id: string) => void;
  reorderHabits: (orderedIds: string[]) => void;

  // Completions
  toggleCompletion: (habitId: string, day?: string) => void;

  // Reflections
  addReflection: (weekStartDate: string, answers: Reflection['answers']) => void;

  // Settings / lifecycle
  updateSettings: (patch: Partial<Settings>) => void;
  completeOnboarding: () => void;
  loadSampleData: () => void;
  resetAll: () => void;
}

export type NewHabitInput = Omit<Habit, 'id' | 'createdAt' | 'order'> &
  Partial<Pick<Habit, 'order'>>;

/** Persist the current AppData slice (fire-and-forget; errors are swallowed). */
function persist(get: () => AppState) {
  const s = get();
  const data: AppData = {
    schemaVersion: s.schemaVersion,
    user: s.user,
    identities: s.identities,
    habits: s.habits,
    completions: s.completions,
    reflections: s.reflections,
    settings: s.settings,
  };
  void repository.save(data);
}

export const useAppStore = create<AppState>((set, get) => ({
  ...emptyAppData(),
  hydrated: false,

  hydrate: async () => {
    const data = await repository.load();
    set({ ...data, hydrated: true });
  },

  addIdentity: (statement) => {
    const identity: Identity = {
      id: createId('idn'),
      statement: statement.trim(),
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ identities: [...s.identities, identity] }));
    persist(get);
    return identity;
  },

  addHabit: (input) => {
    const habit: Habit = {
      ...input,
      id: createId('hab'),
      order: input.order ?? get().habits.length,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({ habits: [...s.habits, habit] }));
    persist(get);
    return habit;
  },

  updateHabit: (id, patch) => {
    set((s) => ({
      habits: s.habits.map((h) => (h.id === id ? { ...h, ...patch } : h)),
    }));
    persist(get);
  },

  archiveHabit: (id) => {
    set((s) => ({
      habits: s.habits.map((h) =>
        h.id === id ? { ...h, archivedAt: new Date().toISOString() } : h,
      ),
    }));
    persist(get);
  },

  deleteHabit: (id) => {
    set((s) => ({
      habits: s.habits.filter((h) => h.id !== id),
      completions: s.completions.filter((c) => c.habitId !== id),
    }));
    persist(get);
  },

  reorderHabits: (orderedIds) => {
    set((s) => ({
      habits: s.habits.map((h) => {
        const idx = orderedIds.indexOf(h.id);
        return idx === -1 ? h : { ...h, order: idx };
      }),
    }));
    persist(get);
  },

  toggleCompletion: (habitId, day = today()) => {
    const existing = get().completions.find(
      (c) => c.habitId === habitId && c.date === day,
    );
    if (existing) {
      set((s) => ({
        completions: s.completions.filter((c) => c.id !== existing.id),
      }));
    } else {
      set((s) => ({
        completions: [
          ...s.completions,
          { id: createId('cmp'), habitId, date: day, createdAt: new Date().toISOString() },
        ],
      }));
    }
    persist(get);
  },

  addReflection: (weekStartDate, answers) => {
    const reflection: Reflection = {
      id: createId('rfl'),
      weekStartDate,
      answers,
      createdAt: new Date().toISOString(),
    };
    set((s) => ({
      // One reflection per week — replace if it already exists.
      reflections: [
        ...s.reflections.filter((r) => r.weekStartDate !== weekStartDate),
        reflection,
      ],
    }));
    persist(get);
  },

  updateSettings: (patch) => {
    set((s) => ({ settings: { ...s.settings, ...patch } }));
    persist(get);
  },

  completeOnboarding: () => {
    set((s) => ({ settings: { ...s.settings, hasOnboarded: true } }));
    persist(get);
  },

  loadSampleData: () => {
    const seed = buildSeed();
    set((s) => ({
      identities: [...s.identities, ...seed.identities],
      habits: [...s.habits, ...seed.habits],
      completions: [...s.completions, ...seed.completions],
      reflections: [...s.reflections, ...seed.reflections],
      settings: { ...s.settings, hasOnboarded: true },
    }));
    persist(get);
  },

  resetAll: () => {
    const fresh = emptyAppData();
    set({ ...fresh });
    void repository.save(fresh);
  },
}));
