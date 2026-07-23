import React from 'react';
import type { CalculatorMode } from '../../types';
import { ToggleButtonGroup, ToggleButton, Box } from '@mui/material';
import { Calculator, Atom, Binary } from 'lucide-react';

interface ModeSelectorProps {
  mode: CalculatorMode;
  onModeChange: (mode: CalculatorMode) => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ mode, onModeChange }) => {
  return (
    <Box sx={{ mb: 2, display: 'flex', justifyContent: 'center' }}>
      <ToggleButtonGroup
        value={mode}
        exclusive
        onChange={(_, newMode) => {
          if (newMode) onModeChange(newMode);
        }}
        fullWidth
        size="small"
        color="primary"
        sx={{ borderRadius: 3 }}
      >
        <ToggleButton value="standard" sx={{ py: 1, gap: 1, textTransform: 'none', fontWeight: 600 }}>
          <Calculator size={16} />
          Standard
        </ToggleButton>
        <ToggleButton value="scientific" sx={{ py: 1, gap: 1, textTransform: 'none', fontWeight: 600 }}>
          <Atom size={16} />
          Scientific
        </ToggleButton>
        <ToggleButton value="programmer" sx={{ py: 1, gap: 1, textTransform: 'none', fontWeight: 600 }}>
          <Binary size={16} />
          Programmer
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
};
