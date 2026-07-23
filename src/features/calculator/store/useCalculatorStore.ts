import { create } from 'zustand';
import type { CalculationRecord, CalculatorMode, ProgrammerBase } from '../types';

interface CalculatorState {
  display: string;
  expression: string;
  memory: number;
  mode: CalculatorMode;
  programmerBase: ProgrammerBase;
  error: string | null;
  history: CalculationRecord[];
  isNewInput: boolean;

  // Actions
  setDisplay: (val: string) => void;
  setExpression: (val: string) => void;
  setMode: (mode: CalculatorMode) => void;
  setProgrammerBase: (base: ProgrammerBase) => void;
  setError: (err: string | null) => void;
  setIsNewInput: (isNew: boolean) => void;

  // Memory Actions
  memoryAdd: (val: number) => void;
  memorySubtract: (val: number) => void;
  memoryClear: () => void;

  // History Actions
  addHistoryRecord: (record: CalculationRecord) => void;
  setHistory: (records: CalculationRecord[]) => void;
  clearHistory: () => void;

  // Global Reset
  resetCalculator: () => void;
}

export const useCalculatorStore = create<CalculatorState>((set) => ({
  display: '0',
  expression: '',
  memory: 0,
  mode: 'standard',
  programmerBase: 'DEC',
  error: null,
  history: [],
  isNewInput: true,

  setDisplay: (val) => set({ display: val, error: null }),
  setExpression: (val) => set({ expression: val }),
  setMode: (mode) => set({ mode }),
  setProgrammerBase: (programmerBase) => set({ programmerBase }),
  setError: (error) => set({ error }),
  setIsNewInput: (isNewInput) => set({ isNewInput }),

  memoryAdd: (val) => set((state) => ({ memory: state.memory + val })),
  memorySubtract: (val) => set((state) => ({ memory: state.memory - val })),
  memoryClear: () => set({ memory: 0 }),

  addHistoryRecord: (record) =>
    set((state) => ({
      history: [record, ...state.history].slice(0, 50),
    })),
  setHistory: (records) => set({ history: records }),
  clearHistory: () => set({ history: [] }),

  resetCalculator: () =>
    set({
      display: '0',
      expression: '',
      error: null,
      isNewInput: true,
    }),
}));
