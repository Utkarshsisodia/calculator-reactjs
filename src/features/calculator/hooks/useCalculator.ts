import { useCalculatorStore } from '../store/useCalculatorStore';
import { executeUnaryFunction, formatNumber, safeEvaluateExpression } from '../utils/evaluator';
import { ValidationError } from '@/shared';
import { useCalculateMutation } from '../api/useCalculateMutation';

export const useCalculator = () => {
  const {
    display,
    expression,
    memory,
    mode,
    error,
    isNewInput,
    setDisplay,
    setExpression,
    setError,
    setIsNewInput,
    memoryAdd,
    memorySubtract,
    memoryClear,
    resetCalculator,
  } = useCalculatorStore();

  const calculateMutation = useCalculateMutation();

  const handleDigit = (digit: string) => {
    if (error) resetCalculator();

    if (isNewInput) {
      setDisplay(digit === '.' ? '0.' : digit);
      setIsNewInput(false);
    } else {
      if (digit === '.' && display.includes('.')) return;
      setDisplay(display + digit);
    }
  };

  const handleOperator = (op: string) => {
    if (error) setError(null);

    const currentExpr = expression ? `${expression} ${display} ${op}` : `${display} ${op}`;
    setExpression(currentExpr);
    setIsNewInput(true);
  };

  const handleEvaluate = () => {
    if (!expression && isNewInput) return;

    const fullExpr = expression ? `${expression} ${display}` : display;

    try {
      const numericResult = safeEvaluateExpression(fullExpr);
      const formattedResult = formatNumber(numericResult);

      setDisplay(formattedResult);
      setExpression('');
      setIsNewInput(true);
      setError(null);

      // Async mutation sync via TanStack Query API Layer
      calculateMutation.mutate({ expression: fullExpr, result: formattedResult, mode });
    } catch (err: unknown) {
      if (err instanceof ValidationError) {
        setError(err.message);
      } else {
        setError('Error');
      }
    }
  };

  const handleUnaryFunction = (functionKey: string) => {
    try {
      const currentValue = parseFloat(display);
      if (isNaN(currentValue)) return;

      const numericResult = executeUnaryFunction(functionKey, currentValue);
      const formattedResult = formatNumber(numericResult);

      setDisplay(formattedResult);
      setIsNewInput(true);
      setError(null);
    } catch (err: unknown) {
      if (err instanceof ValidationError) {
        setError(err.message);
      } else {
        setError('Error');
      }
    }
  };

  const handleClear = () => {
    resetCalculator();
  };

  const handleBackspace = () => {
    if (isNewInput || display.length <= 1 || error) {
      setDisplay('0');
      setIsNewInput(true);
      setError(null);
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  const handleToggleSign = () => {
    if (display === '0' || error) return;
    if (display.startsWith('-')) {
      setDisplay(display.slice(1));
    } else {
      setDisplay('-' + display);
    }
  };

  const handleMemoryStore = () => {
    const val = parseFloat(display);
    if (!isNaN(val)) memoryAdd(val);
  };

  const handleMemorySubtract = () => {
    const val = parseFloat(display);
    if (!isNaN(val)) memorySubtract(val);
  };

  const handleMemoryRecall = () => {
    setDisplay(formatNumber(memory));
    setIsNewInput(true);
  };

  return {
    display,
    expression,
    memory,
    mode,
    error,
    handleDigit,
    handleOperator,
    handleEvaluate,
    handleUnaryFunction,
    handleClear,
    handleBackspace,
    handleToggleSign,
    handleMemoryStore,
    handleMemorySubtract,
    handleMemoryRecall,
    handleMemoryClear: memoryClear,
  };
};
