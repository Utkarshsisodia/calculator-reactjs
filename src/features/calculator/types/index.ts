export type CalculatorMode = 'standard' | 'scientific' | 'programmer';

export type ProgrammerBase = 'HEX' | 'DEC' | 'OCT' | 'BIN';

export type OperatorType = '+' | '-' | '×' | '÷' | '^' | '%' | 'AND' | 'OR' | 'XOR' | 'NOT' | 'LSH' | 'RSH';

export interface CalculationRecord {
  id: string;
  expression: string;
  result: string;
  timestamp: string;
  mode: CalculatorMode;
}

export interface OperationStrategy {
  symbol: string;
  label: string;
  type: 'digit' | 'operator' | 'function' | 'action' | 'constant';
  execute?: (...args: number[]) => number;
  arity?: number; // 1 for unary (sin, sqrt, NOT), 2 for binary (+, -, AND, OR)
  category?: 'standard' | 'scientific' | 'programmer' | 'memory';
}
