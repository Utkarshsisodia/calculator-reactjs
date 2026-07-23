import React from 'react';
import { ButtonGroup, Button, Box } from '@mui/material';

interface MemoryBarProps {
  memory: number;
  onMemoryStore: () => void;
  onMemorySubtract: () => void;
  onMemoryRecall: () => void;
  onMemoryClear: () => void;
}

export const MemoryBar: React.FC<MemoryBarProps> = ({
  memory,
  onMemoryStore,
  onMemorySubtract,
  onMemoryRecall,
  onMemoryClear,
}) => {
  const isMemoryActive = memory !== 0;

  return (
    <Box sx={{ mb: 2 }}>
      <ButtonGroup fullWidth size="small" variant="text" color="inherit">
        <Button disabled={!isMemoryActive} onClick={onMemoryClear} sx={{ fontWeight: 'bold' }}>
          MC
        </Button>
        <Button
          disabled={!isMemoryActive}
          onClick={onMemoryRecall}
          color={isMemoryActive ? 'primary' : 'inherit'}
          sx={{ fontWeight: 'bold' }}
        >
          MR
        </Button>
        <Button onClick={onMemoryStore} sx={{ fontWeight: 'bold' }}>
          M+
        </Button>
        <Button onClick={onMemorySubtract} sx={{ fontWeight: 'bold' }}>
          M-
        </Button>
      </ButtonGroup>
    </Box>
  );
};
