import { safeEvaluateExpression } from '@/features/calculator';
import type { Point2D } from '../types';

/**
 * Evaluates mathematical expression y = f(x) for a specific x value.
 */
export const evaluateFunctionAtX = (expression: string, xVal: number): number | null => {
  if (!expression.trim()) return null;

  try {
    // Format expression to handle x variable and implicit multiplications
    let expr = expression
      .replace(/(\d)x/g, '$1*x')
      .replace(/x(\d)/g, 'x*$1')
      .replace(/x\^(\d+)/g, 'pow(x, $1)')
      .replace(/x\^2/g, 'pow(x, 2)')
      .replace(/x\^3/g, 'pow(x, 3)')
      .replace(/\bsin\b/g, 'Math.sin')
      .replace(/\bcos\b/g, 'Math.cos')
      .replace(/\btan\b/g, 'Math.tan')
      .replace(/\bsqrt\b/g, 'Math.sqrt')
      .replace(/\blog\b/g, 'Math.log10')
      .replace(/\bln\b/g, 'Math.log')
      .replace(/\bexp\b/g, 'Math.exp')
      .replace(/\babs\b/g, 'Math.abs')
      .replace(/\bpow\b/g, 'Math.pow')
      .replace(/\bpi\b/gi, 'Math.PI');

    // Substitute 'x' variable safely
    // eslint-disable-next-line no-new-func
    const evalFn = new Function('x', 'Math', `"use strict"; return (${expr});`);
    const result = evalFn(xVal, Math);

    if (typeof result !== 'number' || isNaN(result) || !isFinite(result)) {
      return null;
    }

    return result;
  } catch {
    // Try fallback evaluator
    try {
      const sanitized = expression.replace(/x/g, `(${xVal})`);
      return safeEvaluateExpression(sanitized);
    } catch {
      return null;
    }
  }
};

/**
 * Samples a function over canvas pixel width for smooth curve rendering.
 */
export const sampleFunctionPoints = (
  expression: string,
  xMin: number,
  xMax: number,
  canvasWidth: number
): Point2D[] => {
  const points: Point2D[] = [];
  const step = (xMax - xMin) / canvasWidth;

  for (let px = 0; px <= canvasWidth; px += 2) {
    const xVal = xMin + px * step;
    const yVal = evaluateFunctionAtX(expression, xVal);

    if (yVal !== null && !isNaN(yVal) && isFinite(yVal)) {
      points.push({ x: xVal, y: yVal });
    } else {
      // Push indicator gap
      points.push({ x: xVal, y: NaN });
    }
  }

  return points;
};
