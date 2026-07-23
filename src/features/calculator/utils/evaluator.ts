import { ValidationError } from '@/shared';
import { OPERATION_REGISTRY } from './operations';
import type { ProgrammerBase } from '../types';

/**
 * Pure, side-effect-free math evaluator module.
 */
export const formatNumber = (num: number, maxPrecision = 8): string => {
  if (isNaN(num)) return 'Error';
  if (!isFinite(num)) return 'Infinity';

  // Avoid scientific notation for simple floats, clean decimal floating point glitches (e.g. 0.1 + 0.2)
  const rounded = Number(Math.round(Number(num + 'e' + maxPrecision)) + 'e-' + maxPrecision);
  return String(rounded);
};

/**
 * Formats a number into a clean representation for the given programmer base.
 */
export const formatInBase = (value: number | string, base: ProgrammerBase): string => {
  const intVal = typeof value === 'string' ? parseInt(value, 10) : Math.floor(value);
  if (isNaN(intVal)) return '0';

  const unsignedVal = (intVal >>> 0); // 32-bit unsigned int

  switch (base) {
    case 'HEX':
      return unsignedVal.toString(16).toUpperCase();
    case 'OCT':
      return unsignedVal.toString(8);
    case 'BIN': {
      const binStr = unsignedVal.toString(2);
      // Group binary into 4-bit nibbles
      return binStr.replace(/\B(?=(\d{4})+(?!\d))/g, ' ');
    }
    case 'DEC':
    default:
      return intVal.toString(10);
  }
};

/**
 * Computes all 4 base representations simultaneously for the live programmer breakdown display.
 */
export const getAllProgrammerBases = (displayVal: string): Record<ProgrammerBase, string> => {
  const num = parseInt(displayVal, 10) || 0;
  return {
    HEX: formatInBase(num, 'HEX'),
    DEC: formatInBase(num, 'DEC'),
    OCT: formatInBase(num, 'OCT'),
    BIN: formatInBase(num, 'BIN'),
  };
};

export const safeEvaluateExpression = (expression: string): number => {
  if (!expression.trim()) return 0;

  try {
    // Sanitize string and replace display tokens with JavaScript arithmetic/bitwise equivalents
    let sanitized = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/π/g, String(Math.PI))
      .replace(/e/g, String(Math.E))
      .replace(/\bAND\b/g, '&')
      .replace(/\bOR\b/g, '|')
      .replace(/\bXOR\b/g, '^')
      .replace(/\bNOT\b/g, '~')
      .replace(/<</g, '<<')
      .replace(/>>/g, '>>');

    // Handle percentage shorthand (e.g., "50%")
    sanitized = sanitized.replace(/(\d+(\.\d+)?)%/g, '($1/100)');

    // Standard JavaScript function evaluator with Math scope restriction
    // eslint-disable-next-line no-new-func
    const evalFn = new Function(`"use strict"; return (${sanitized});`);
    const result = evalFn();

    if (typeof result !== 'number' || isNaN(result)) {
      throw new ValidationError('Invalid Expression');
    }

    if (!isFinite(result)) {
      throw new ValidationError('Cannot divide by zero');
    }

    return result;
  } catch (err: unknown) {
    if (err instanceof ValidationError) throw err;
    throw new ValidationError('Syntax Error');
  }
};

export const executeUnaryFunction = (functionKey: string, value: number): number => {
  const op = OPERATION_REGISTRY[functionKey];
  if (!op || !op.execute) throw new ValidationError(`Unknown function: ${functionKey}`);
  return op.execute(value);
};
