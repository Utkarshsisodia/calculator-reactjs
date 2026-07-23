import React from 'react';
import type { CalculationRecord } from '@/features/calculator';
import { HistoryItem } from './HistoryItem';
import { Box, Typography } from '@mui/material';
import { History } from 'lucide-react';

interface HistoryListProps {
  history: CalculationRecord[];
  onSelect: (expression: string, result: string) => void;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onSelect }) => {
  if (history.length === 0) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', py: 8, color: 'text.secondary', gap: 1 }}>
        <History size={48} strokeWidth={1.5} />
        <Typography variant="subtitle2">No calculation history yet</Typography>
        <Typography variant="caption">Calculations will appear here automatically</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, overflowY: 'auto', maxHeight: 'calc(100vh - 220px)', pr: 0.5 }}>
      {history.map((item) => (
        <HistoryItem key={item.id} item={item} onSelect={onSelect} />
      ))}
    </Box>
  );
};
