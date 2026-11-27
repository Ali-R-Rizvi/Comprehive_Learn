"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import {
  defaultSplashSettings,
  SPLASH_STORAGE_KEY,
  type SplashSettings,
} from "@/lib/splash-config";

type SplashStore = {
  settings: SplashSettings;
  hydrated: boolean;
  previewKey: number;
  update: (changes: Partial<SplashSettings>) => void;
  reset: () => void;
  preview: () => void;
};

export const useSplashStore = create<SplashStore>()(
  persist(
    (set) => ({
      settings: defaultSplashSettings,
      hydrated: false,
      previewKey: 0,
      update: (changes) =>
        set((state) => ({ settings: { ...state.settings, ...changes } })),
      reset: () => set({ settings: defaultSplashSettings }),
      preview: () => set((state) => ({ previewKey: state.previewKey + 1 })),
    }),
    {
      name: SPLASH_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ settings: state.settings }),
      // Fill in fields added after the user last saved.
      merge: (persisted, current) => ({
        ...current,
        settings: {
          ...defaultSplashSettings,
          ...(persisted as { settings?: Partial<SplashSettings> } | undefined)
            ?.settings,
        },
      }),
      // Hydrated after mount so server and client render the same defaults.
      skipHydration: true,
    },
  ),
);

export async function hydrateSplashSettings() {
  try {
    await useSplashStore.persist?.rehydrate();
  } finally {
    useSplashStore.setState({ hydrated: true });
  }
}
