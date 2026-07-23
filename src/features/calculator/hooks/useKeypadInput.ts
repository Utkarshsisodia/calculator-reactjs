import { useEffect } from 'react';

interface KeypadHandlers {
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onEvaluate: () => void;
  onClear: () => void;
  onBackspace: () => void;
}

export const useKeypadInput = ({
  onDigit,
  onOperator,
  onEvaluate,
  onClear,
  onBackspace,
}: KeypadHandlers) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Avoid intercepting inputs inside text boxes/dialogs if opened
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      if (e.key >= '0' && e.key <= '9') {
        onDigit(e.key);
      } else if (e.key === '.') {
        onDigit('.');
      } else if (e.key === '+') {
        onOperator('+');
      } else if (e.key === '-') {
        onOperator('-');
      } else if (e.key === '*') {
        onOperator('×');
      } else if (e.key === '/') {
        e.preventDefault();
        onOperator('÷');
      } else if (e.key === '%') {
        onOperator('%');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        onEvaluate();
      } else if (e.key === 'Backspace') {
        onBackspace();
      } else if (e.key === 'Escape') {
        onClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onDigit, onOperator, onEvaluate, onClear, onBackspace]);
};
