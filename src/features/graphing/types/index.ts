export interface EquationConfig {
  id: string;
  expression: string; // e.g. "sin(x)", "x^2 - 4"
  color: string;
  visible: boolean;
  error?: string | null;
}

export interface GraphViewport {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  showGrid: boolean;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface PresetFunction {
  id: string;
  name: string;
  expression: string;
  category: 'trig' | 'algebraic' | 'exponential';
}
