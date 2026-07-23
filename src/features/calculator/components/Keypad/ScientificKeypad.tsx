import React from 'react';
import { KeypadButton } from './KeypadButton';
import { Box, Paper } from '@mui/material';

interface ScientificKeypadProps {
  onUnaryFunction: (funcKey: string) => void;
  onOperator: (op: string) => void;
  onConstant: (constantVal: string) => void;
}

export const ScientificKeypad: React.FC<ScientificKeypadProps> = ({
  onUnaryFunction,
  onOperator,
  onConstant,
}) => {
  return (
    <Paper
      elevation={0}
      sx={{
        p: 1.5,
        mb: 2,
        borderRadius: 3,
        bgcolor: 'action.hover',
        border: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
        <KeypadButton label="sin" category="function" size="small" onClick={() => onUnaryFunction('sin')} />
        <KeypadButton label="cos" category="function" size="small" onClick={() => onUnaryFunction('cos')} />
        <KeypadButton label="tan" category="function" size="small" onClick={() => onUnaryFunction('tan')} />

        <KeypadButton label="√x" category="function" size="small" onClick={() => onUnaryFunction('sqrt')} />
        <KeypadButton label="x²" category="function" size="small" onClick={() => onUnaryFunction('sqr')} />
        <KeypadButton label="xʸ" category="operator" size="small" onClick={() => onOperator('^')} />

        <KeypadButton label="log" category="function" size="small" onClick={() => onUnaryFunction('log')} />
        <KeypadButton label="ln" category="function" size="small" onClick={() => onUnaryFunction('ln')} />
        <KeypadButton label="n!" category="function" size="small" onClick={() => onUnaryFunction('factorial')} />

        <KeypadButton label="1/x" category="function" size="small" onClick={() => onUnaryFunction('reciprocal')} />
        <KeypadButton label="π" category="function" size="small" onClick={() => onConstant('3.1415926535')} />
        <KeypadButton label="e" category="function" size="small" onClick={() => onConstant('2.7182818284')} />
      </Box>
    </Paper>
  );
};
