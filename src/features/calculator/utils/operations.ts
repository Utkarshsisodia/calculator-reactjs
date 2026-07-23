import { ValidationError } from '@/shared';
import type { OperationStrategy } from '../types';

/**
 * Strategy Registry for calculator operations following the Open-Closed Principle (OCP).
 * New math functions (e.g., log2, abs, sinh) can be registered here without modifying existing evaluation code.
 */
export const OPERATION_REGISTRY: Record<string, OperationStrategy> = {
  // Constants
  π: {
    symbol: 'π',
    label: 'π',
    type: 'constant',
    execute: () => Math.PI,
    category: 'scientific',
  },
  e: {
    symbol: 'e',
    label: 'e',
    type: 'constant',
    execute: () => Math.E,
    category: 'scientific',
  },

  // Unary Scientific Functions
  sin: {
    symbol: 'sin',
    label: 'sin',
    type: 'function',
    arity: 1,
    execute: (x) => Math.sin((x * Math.PI) / 180), // Degree based
    category: 'scientific',
  },
  cos: {
    symbol: 'cos',
    label: 'cos',
    type: 'function',
    arity: 1,
    execute: (x) => Math.cos((x * Math.PI) / 180),
    category: 'scientific',
  },
  tan: {
    symbol: 'tan',
    label: 'tan',
    type: 'function',
    arity: 1,
    execute: (x) => {
      const rad = (x * Math.PI) / 180;
      if (Math.abs(Math.cos(rad)) < 1e-15) {
        throw new ValidationError('Tangent undefined at this angle');
      }
      return Math.tan(rad);
    },
    category: 'scientific',
  },
  sqrt: {
    symbol: '√',
    label: '√x',
    type: 'function',
    arity: 1,
    execute: (x) => {
      if (x < 0) throw new ValidationError('Cannot compute square root of negative number');
      return Math.sqrt(x);
    },
    category: 'scientific',
  },
  sqr: {
    symbol: 'x²',
    label: 'x²',
    type: 'function',
    arity: 1,
    execute: (x) => Math.pow(x, 2),
    category: 'scientific',
  },
  cube: {
    symbol: 'x³',
    label: 'x³',
    type: 'function',
    arity: 1,
    execute: (x) => Math.pow(x, 3),
    category: 'scientific',
  },
  log: {
    symbol: 'log',
    label: 'log',
    type: 'function',
    arity: 1,
    execute: (x) => {
      if (x <= 0) throw new ValidationError('Logarithm defined only for positive numbers');
      return Math.log10(x);
    },
    category: 'scientific',
  },
  ln: {
    symbol: 'ln',
    label: 'ln',
    type: 'function',
    arity: 1,
    execute: (x) => {
      if (x <= 0) throw new ValidationError('Natural logarithm defined only for positive numbers');
      return Math.log(x);
    },
    category: 'scientific',
  },
  factorial: {
    symbol: 'n!',
    label: 'n!',
    type: 'function',
    arity: 1,
    execute: (x) => {
      if (x < 0 || !Number.isInteger(x)) {
        throw new ValidationError('Factorial defined only for non-negative integers');
      }
      if (x > 170) throw new ValidationError('Overflow: Result too large');
      let result = 1;
      for (let i = 2; i <= x; i++) result *= i;
      return result;
    },
    category: 'scientific',
  },
  reciprocal: {
    symbol: '1/x',
    label: '1/x',
    type: 'function',
    arity: 1,
    execute: (x) => {
      if (x === 0) throw new ValidationError('Cannot divide by zero');
      return 1 / x;
    },
    category: 'scientific',
  },

  // Binary Operations
  add: {
    symbol: '+',
    label: '+',
    type: 'operator',
    arity: 2,
    execute: (a, b) => a + b,
    category: 'standard',
  },
  subtract: {
    symbol: '-',
    label: '-',
    type: 'operator',
    arity: 2,
    execute: (a, b) => a - b,
    category: 'standard',
  },
  multiply: {
    symbol: '×',
    label: '×',
    type: 'operator',
    arity: 2,
    execute: (a, b) => a * b,
    category: 'standard',
  },
  divide: {
    symbol: '÷',
    label: '÷',
    type: 'operator',
    arity: 2,
    execute: (a, b) => {
      if (b === 0) throw new ValidationError('Cannot divide by zero');
      return a / b;
    },
    category: 'standard',
  },
  power: {
    symbol: '^',
    label: 'xʸ',
    type: 'operator',
    arity: 2,
    execute: (a, b) => Math.pow(a, b),
    category: 'scientific',
  },
  modulo: {
    symbol: '%',
    label: '%',
    type: 'operator',
    arity: 2,
    execute: (a, b) => {
      if (b === 0) throw new ValidationError('Cannot divide by zero');
      return a % b;
    },
    category: 'standard',
  },

  // Bitwise Programmer Operations
  and: {
    symbol: 'AND',
    label: 'AND',
    type: 'operator',
    arity: 2,
    execute: (a, b) => (a & b) >>> 0,
    category: 'programmer',
  },
  or: {
    symbol: 'OR',
    label: 'OR',
    type: 'operator',
    arity: 2,
    execute: (a, b) => (a | b) >>> 0,
    category: 'programmer',
  },
  xor: {
    symbol: 'XOR',
    label: 'XOR',
    type: 'operator',
    arity: 2,
    execute: (a, b) => (a ^ b) >>> 0,
    category: 'programmer',
  },
  not: {
    symbol: 'NOT',
    label: 'NOT',
    type: 'function',
    arity: 1,
    execute: (a) => (~a) >>> 0,
    category: 'programmer',
  },
  lsh: {
    symbol: '<<',
    label: 'LSH',
    type: 'operator',
    arity: 2,
    execute: (a, b) => (a << b) >>> 0,
    category: 'programmer',
  },
  rsh: {
    symbol: '>>',
    label: 'RSH',
    type: 'operator',
    arity: 2,
    execute: (a, b) => (a >> b) >>> 0,
    category: 'programmer',
  },
};

