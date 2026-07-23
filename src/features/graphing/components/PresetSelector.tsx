import React from 'react';
import { Box, Chip, Typography } from '@mui/material';
import { Sparkles } from 'lucide-react';
import { PRESET_FUNCTIONS } from '../store/useGraphingStore';
import type { PresetFunction } from '../types';

interface PresetSelectorProps {
  onSelectPreset: (preset: PresetFunction) => void;
}

export const PresetSelector: React.FC<PresetSelectorProps> = ({ onSelectPreset }) => {
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Sparkles size={16} color="#89b4fa" />
        <Typography variant="subtitle2" color="text.secondary">
          Quick Preset Functions:
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {PRESET_FUNCTIONS.map((preset) => (
          <Chip
            key={preset.id}
            label={`${preset.name} (${preset.expression})`}
            onClick={() => onSelectPreset(preset)}
            color="primary"
            variant="outlined"
            clickable
            size="small"
            sx={{ fontWeight: 500 }}
          />
        ))}
      </Box>
    </Box>
  );
};
