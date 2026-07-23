import { create } from 'zustand';
import type { EquationConfig, GraphViewport, Point2D, PresetFunction } from '../types';

export const PRESET_FUNCTIONS: PresetFunction[] = [
  { id: 'sin', name: 'Sine Wave', expression: 'sin(x)', category: 'trig' },
  { id: 'cos', name: 'Cosine Wave', expression: 'cos(x)', category: 'trig' },
  { id: 'quad', name: 'Parabola', expression: 'x^2 - 4', category: 'algebraic' },
  { id: 'cubic', name: 'Cubic Curve', expression: 'x^3 - 3*x', category: 'algebraic' },
  { id: 'sqrt', name: 'Square Root', expression: 'sqrt(x)', category: 'algebraic' },
  { id: 'exp', name: 'Exponential', expression: 'exp(x/2)', category: 'exponential' },
];

const DEFAULT_COLORS = ['#89b4fa', '#f38ba8', '#a6e3a1', '#fab387', '#cba6f7', '#74c7ec'];

interface GraphingState {
  equations: EquationConfig[];
  viewport: GraphViewport;
  hoverPoint: Point2D | null;

  // Actions
  addEquation: (expression?: string) => void;
  updateEquation: (id: string, updates: Partial<EquationConfig>) => void;
  toggleEquationVisibility: (id: string) => void;
  removeEquation: (id: string) => void;
  
  setViewport: (viewport: Partial<GraphViewport>) => void;
  toggleGrid: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
  resetViewport: () => void;
  
  setHoverPoint: (pt: Point2D | null) => void;
  loadPreset: (preset: PresetFunction) => void;
}

const DEFAULT_VIEWPORT: GraphViewport = {
  xMin: -10,
  xMax: 10,
  yMin: -6,
  yMax: 6,
  showGrid: true,
};

export const useGraphingStore = create<GraphingState>((set) => ({
  equations: [
    { id: '1', expression: 'sin(x)', color: '#89b4fa', visible: true },
    { id: '2', expression: 'x^2 - 4', color: '#f38ba8', visible: true },
  ],
  viewport: { ...DEFAULT_VIEWPORT },
  hoverPoint: null,

  addEquation: (expression = '') =>
    set((state) => {
      const validExpr = typeof expression === 'string' ? expression : '';
      const color = DEFAULT_COLORS[state.equations.length % DEFAULT_COLORS.length];
      const newEq: EquationConfig = {
        id: Math.random().toString(36).substring(2, 9),
        expression: validExpr,
        color,
        visible: true,
      };
      return { equations: [...state.equations, newEq] };
    }),

  updateEquation: (id, updates) =>
    set((state) => ({
      equations: state.equations.map((eq) => (eq.id === id ? { ...eq, ...updates } : eq)),
    })),

  toggleEquationVisibility: (id) =>
    set((state) => ({
      equations: state.equations.map((eq) =>
        eq.id === id ? { ...eq, visible: !eq.visible } : eq
      ),
    })),

  removeEquation: (id) =>
    set((state) => ({
      equations: state.equations.filter((eq) => eq.id !== id),
    })),

  setViewport: (updates) =>
    set((state) => ({
      viewport: { ...state.viewport, ...updates },
    })),

  toggleGrid: () =>
    set((state) => ({
      viewport: { ...state.viewport, showGrid: !state.viewport.showGrid },
    })),

  zoomIn: () =>
    set((state) => {
      const { xMin, xMax, yMin, yMax } = state.viewport;
      const xCenter = (xMin + xMax) / 2;
      const yCenter = (yMin + yMax) / 2;
      const xSpan = (xMax - xMin) * 0.4;
      const ySpan = (yMax - yMin) * 0.4;

      return {
        viewport: {
          ...state.viewport,
          xMin: xCenter - xSpan,
          xMax: xCenter + xSpan,
          yMin: yCenter - ySpan,
          yMax: yCenter + ySpan,
        },
      };
    }),

  zoomOut: () =>
    set((state) => {
      const { xMin, xMax, yMin, yMax } = state.viewport;
      const xCenter = (xMin + xMax) / 2;
      const yCenter = (yMin + yMax) / 2;
      const xSpan = (xMax - xMin) * 0.65;
      const ySpan = (yMax - yMin) * 0.65;

      return {
        viewport: {
          ...state.viewport,
          xMin: xCenter - xSpan,
          xMax: xCenter + xSpan,
          yMin: yCenter - ySpan,
          yMax: yCenter + ySpan,
        },
      };
    }),

  resetViewport: () => set({ viewport: { ...DEFAULT_VIEWPORT } }),

  setHoverPoint: (hoverPoint) => set({ hoverPoint }),

  loadPreset: (preset) =>
    set((state) => {
      const exists = state.equations.some((eq) => eq.expression === preset.expression);
      if (exists) return state;

      const color = DEFAULT_COLORS[state.equations.length % DEFAULT_COLORS.length];
      const newEq: EquationConfig = {
        id: Math.random().toString(36).substring(2, 9),
        expression: preset.expression,
        color,
        visible: true,
      };

      return { equations: [...state.equations, newEq] };
    }),
}));
