import { create } from 'zustand';
import type { ConversionCategory } from '../types';
import { UNIT_DATABASE } from '../utils/units';

interface ConverterState {
  category: ConversionCategory;
  fromUnitId: string;
  toUnitId: string;
  inputValue: string;

  // Actions
  setCategory: (cat: ConversionCategory) => void;
  setFromUnitId: (unitId: string) => void;
  setToUnitId: (unitId: string) => void;
  setInputValue: (val: string) => void;
  swapUnits: () => void;
}

export const useConverterStore = create<ConverterState>((set) => ({
  category: 'length',
  fromUnitId: 'm',
  toUnitId: 'km',
  inputValue: '1',

  setCategory: (category) => {
    const units = UNIT_DATABASE[category] || [];
    const defaultFrom = units[0]?.id || '';
    const defaultTo = units[1]?.id || units[0]?.id || '';
    set({ category, fromUnitId: defaultFrom, toUnitId: defaultTo });
  },

  setFromUnitId: (fromUnitId) => set({ fromUnitId }),
  setToUnitId: (toUnitId) => set({ toUnitId }),
  setInputValue: (inputValue) => set({ inputValue }),

  swapUnits: () =>
    set((state) => ({
      fromUnitId: state.toUnitId,
      toUnitId: state.fromUnitId,
    })),
}));
