import React from 'react';
import type { CalculationRecord } from '@/features/calculator';
import { Paper, Box, Typography, Chip } from '@mui/material';
import { Clock, CornerDownLeft } from 'lucide-react';

interface HistoryItemProps {
  item: CalculationRecord;
  onSelect: (expression: string, result: string) => void;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ item, onSelect }) => {
  return (
    <Paper
      elevation={1}
      onClick={() => onSelect(item.expression, item.result)}
      sx={{
        p: 2,
        borderRadius: 3,
        cursor: 'pointer',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'primary.main',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary', fontSize: '0.75rem' }}>
          <Clock size={12} />
          <span>{item.timestamp}</span>
        </Box>
        <Chip label={item.mode} size="small" variant="outlined" sx={{ height: 20, fontSize: '0.65rem' }} />
      </Box>

      <Typography variant="caption" color="text.secondary" sx={{ fontFamily: 'monospace', display: 'block', textAlign: 'right' }}>
        {item.expression} =
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 0.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'primary.main', fontSize: '0.75rem', fontWeight: 600 }}>
          <CornerDownLeft size={14} /> Recall
        </Box>
        <Typography variant="h6" sx={{ fontWeight: 'bold', fontFamily: 'monospace' }}>
          {item.result}
        </Typography>
      </Box>
    </Paper>
  );
};
