import { create } from 'zustand';
import type { ThemeMode } from '@/shared';

interface SettingsState {
  theme: ThemeMode;
  precision: number;
  soundEnabled: boolean;
  setTheme: (theme: ThemeMode) => void;
  setPrecision: (precision: number) => void;
  toggleSound: () => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  theme: 'dark',
  precision: 8,
  soundEnabled: true,
  setTheme: (theme) => set({ theme }),
  setPrecision: (precision) => set({ precision }),
  toggleSound: () => set((state) => ({ soundEnabled: !state.soundEnabled })),
}));
