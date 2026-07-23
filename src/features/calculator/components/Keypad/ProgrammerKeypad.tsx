import React from 'react';
import { Box, Button } from '@mui/material';
import type { ProgrammerBase } from '../../types';

interface ProgrammerKeypadProps {
  activeBase: ProgrammerBase;
  onDigit: (digit: string) => void;
  onOperator: (op: string) => void;
  onUnaryFunction: (funcKey: string) => void;
}

export const ProgrammerKeypad: React.FC<ProgrammerKeypadProps> = ({
  activeBase,
  onDigit,
  onOperator,
  onUnaryFunction,
}) => {
  const isHexKeyDisabled = activeBase !== 'HEX';

  const bitwiseOps = [
    { label: 'AND', action: () => onOperator(' AND ') },
    { label: 'OR', action: () => onOperator(' OR ') },
    { label: 'XOR', action: () => onOperator(' XOR ') },
    { label: 'NOT', action: () => onUnaryFunction('not') },
    { label: 'LSH', action: () => onOperator(' << ') },
    { label: 'RSH', action: () => onOperator(' >> ') },
  ];

  const hexDigits = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 1.5 }}>
      {/* Bitwise Operators Row */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1 }}>
        {bitwiseOps.map((op) => (
          <Button
            key={op.label}
            variant="outlined"
            color="secondary"
            size="small"
            onClick={op.action}
            sx={{ fontWeight: 'bold', minWidth: 0, p: 0.75, fontSize: '0.75rem' }}
          >
            {op.label}
          </Button>
        ))}
      </Box>

      {/* Hexadecimal Digits Row (A-F) */}
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 1 }}>
        {hexDigits.map((hexChar) => (
          <Button
            key={hexChar}
            variant="contained"
            color="primary"
            size="small"
            disabled={isHexKeyDisabled}
            onClick={() => onDigit(hexChar)}
            sx={{ fontWeight: 'bold', minWidth: 0, p: 0.75, fontSize: '0.85rem' }}
          >
            {hexChar}
          </Button>
        ))}
      </Box>
    </Box>
  );
};
