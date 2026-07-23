import React from 'react';
import {
  TextField,
  FormControl,
  Select,
  MenuItem,
  IconButton,
  Typography,
  Paper,
  Box,
} from '@mui/material';
import { ArrowLeftRight } from 'lucide-react';
import type { UnitDefinition } from '../types';

interface UnitInputCardProps {
  inputValue: string;
  onInputChange: (val: string) => void;
  fromUnitId: string;
  onFromUnitChange: (id: string) => void;
  toUnitId: string;
  onToUnitChange: (id: string) => void;
  units: UnitDefinition[];
  convertedValue: string;
  onSwap: () => void;
}

export const UnitInputCard: React.FC<UnitInputCardProps> = ({
  inputValue,
  onInputChange,
  fromUnitId,
  onFromUnitChange,
  toUnitId,
  onToUnitChange,
  units,
  convertedValue,
  onSwap,
}) => {
  const currentToUnit = units.find((u) => u.id === toUnitId);

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4, borderRadius: 2 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr auto 1fr' },
          gap: 2,
          alignItems: 'center',
        }}
      >
        {/* Source Unit Input */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Typography variant="caption" color="text.secondary">
            From Unit
          </Typography>
          <TextField
            label="Value"
            type="number"
            value={inputValue}
            onChange={(e) => onInputChange(e.target.value)}
            fullWidth
            variant="outlined"
          />
          <FormControl fullWidth>
            <Select
              value={fromUnitId}
              onChange={(e) => onFromUnitChange(e.target.value as string)}
              displayEmpty
            >
              {units.map((unit) => (
                <MenuItem key={unit.id} value={unit.id}>
                  {unit.name} ({unit.symbol})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Swap Button */}
        <Box sx={{ display: 'flex', justifyContent: 'center', py: { xs: 1, md: 0 } }}>
          <IconButton
            onClick={onSwap}
            color="primary"
            sx={{
              bgcolor: 'action.hover',
              '&:hover': { bgcolor: 'action.selected' },
              p: 1.5,
            }}
            aria-label="swap units"
          >
            <ArrowLeftRight size={22} />
          </IconButton>
        </Box>

        {/* Target Unit Result Output */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Typography variant="caption" color="text.secondary">
            To Unit (Result)
          </Typography>
          <Paper
            variant="outlined"
            sx={{
              p: 1.75,
              bgcolor: 'action.hover',
              minHeight: 56,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <Typography variant="h6" noWrap sx={{ fontWeight: 'bold' }}>
              {convertedValue} {currentToUnit?.symbol}
            </Typography>
          </Paper>
          <FormControl fullWidth>
            <Select
              value={toUnitId}
              onChange={(e) => onToUnitChange(e.target.value as string)}
              displayEmpty
            >
              {units.map((unit) => (
                <MenuItem key={unit.id} value={unit.id}>
                  {unit.name} ({unit.symbol})
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Box>
    </Paper>
  );
};
