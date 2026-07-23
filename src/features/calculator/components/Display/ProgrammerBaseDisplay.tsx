import React from 'react';
import { Paper, Box, Typography } from '@mui/material';
import type { ProgrammerBase } from '../../types';
import { getAllProgrammerBases } from '../../utils/evaluator';

interface ProgrammerBaseDisplayProps {
  displayValue: string;
  activeBase: ProgrammerBase;
  onBaseChange: (base: ProgrammerBase) => void;
}

const BASES: { id: ProgrammerBase; label: string }[] = [
  { id: 'HEX', label: 'HEX (16)' },
  { id: 'DEC', label: 'DEC (10)' },
  { id: 'OCT', label: 'OCT (8)' },
  { id: 'BIN', label: 'BIN (2)' },
];

export const ProgrammerBaseDisplay: React.FC<ProgrammerBaseDisplayProps> = ({
  displayValue,
  activeBase,
  onBaseChange,
}) => {
  const allBases = getAllProgrammerBases(displayValue);

  return (
    <Paper
      elevation={2}
      sx={{
        p: 1.5,
        mb: 2,
        borderRadius: 2,
        bgcolor: 'action.hover',
        display: 'flex',
        flexDirection: 'column',
        gap: 0.75,
      }}
    >
      {BASES.map((b) => {
        const isActive = activeBase === b.id;
        const baseVal = allBases[b.id];

        return (
          <Box
            key={b.id}
            onClick={() => onBaseChange(b.id)}
            sx={{
              display: 'flex',
              justify: 'space-between',
              alignItems: 'center',
              p: 0.75,
              px: 1.5,
              borderRadius: 1,
              bgcolor: isActive ? 'primary.main' : 'transparent',
              color: isActive ? 'primary.contrastText' : 'text.primary',
              cursor: 'pointer',
              transition: 'background-color 0.15s ease',
              '&:hover': {
                bgcolor: isActive ? 'primary.main' : 'action.selected',
              },
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 'bold', fontFamily: 'monospace', minWidth: 60 }}>
              {b.label}
            </Typography>
            <Typography variant="body2" sx={{ fontFamily: 'monospace', fontWeight: 600, wordBreak: 'break-all' }}>
              {baseVal}
            </Typography>
          </Box>
        );
      })}
    </Paper>
  );
};
