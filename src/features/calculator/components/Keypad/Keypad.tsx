import React from 'react';
import { KeypadButton } from './KeypadButton';
import { Box } from '@mui/material';
import { Delete } from 'lucide-react';

interface KeypadProps {
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onEvaluate: () => void;
  onClear: () => void;
  onBackspace: () => void;
  onToggleSign: () => void;
}

export const Keypad: React.FC<KeypadProps> = ({
  onDigit,
  onOperator,
  onEvaluate,
  onClear,
  onBackspace,
  onToggleSign,
}) => {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1.5 }}>
      {/* Row 1 */}
      <KeypadButton label="AC" category="action" onClick={onClear} />
      <KeypadButton label={<Delete size={20} />} category="action" onClick={onBackspace} />
      <KeypadButton label="%" category="operator" onClick={() => onOperator('%')} />
      <KeypadButton label="÷" category="operator" onClick={() => onOperator('÷')} />

      {/* Row 2 */}
      <KeypadButton label="7" onClick={() => onDigit('7')} />
      <KeypadButton label="8" onClick={() => onDigit('8')} />
      <KeypadButton label="9" onClick={() => onDigit('9')} />
      <KeypadButton label="×" category="operator" onClick={() => onOperator('×')} />

      {/* Row 3 */}
      <KeypadButton label="4" onClick={() => onDigit('4')} />
      <KeypadButton label="5" onClick={() => onDigit('5')} />
      <KeypadButton label="6" onClick={() => onDigit('6')} />
      <KeypadButton label="-" category="operator" onClick={() => onOperator('-')} />

      {/* Row 4 */}
      <KeypadButton label="1" onClick={() => onDigit('1')} />
      <KeypadButton label="2" onClick={() => onDigit('2')} />
      <KeypadButton label="3" onClick={() => onDigit('3')} />
      <KeypadButton label="+" category="operator" onClick={() => onOperator('+')} />

      {/* Row 5 */}
      <KeypadButton label="±" onClick={onToggleSign} />
      <KeypadButton label="0" onClick={() => onDigit('0')} />
      <KeypadButton label="." onClick={() => onDigit('.')} />
      <KeypadButton label="=" category="accent" onClick={onEvaluate} />
    </Box>
  );
};
