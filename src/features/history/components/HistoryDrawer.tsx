import React from 'react';
import type { HistoryDrawerProps } from '../types';
import { useHistoryQuery } from '../api/useHistoryQuery';
import { useClearHistoryMutation } from '../api/useClearHistoryMutation';
import { HistoryList } from './HistoryList';
import { Drawer, Box, Typography, IconButton, Button, CircularProgress } from '@mui/material';
import { X, Trash2, History as HistoryIcon } from 'lucide-react';

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  onRecallExpression,
}) => {
  const { data: history = [], isLoading } = useHistoryQuery();
  const clearMutation = useClearHistoryMutation();

  return (
    <Drawer anchor="right" open={isOpen} onClose={onClose}>
      <Box sx={{ width: { xs: 320, sm: 400 }, p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 2, borderBottom: '1px solid', borderColor: 'divider', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
            <HistoryIcon size={20} color="#0284c7" />
            Calculation History
          </Typography>
          <IconButton onClick={onClose} size="small">
            <X size={20} />
          </IconButton>
        </Box>

        {/* Content List */}
        <Box sx={{ flex: 1, overflowY: 'auto' }}>
          {isLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
              <CircularProgress size={32} />
            </Box>
          ) : (
            <HistoryList
              history={history}
              onSelect={(expr, res) => {
                onRecallExpression(expr, res);
                onClose();
              }}
            />
          )}
        </Box>

        {/* Clear Button */}
        {history.length > 0 && (
          <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider', mt: 2 }}>
            <Button
              variant="contained"
              color="error"
              fullWidth
              startIcon={clearMutation.isPending ? <CircularProgress size={16} color="inherit" /> : <Trash2 size={16} />}
              onClick={() => clearMutation.mutate()}
              disabled={clearMutation.isPending}
              sx={{ borderRadius: 3 }}
            >
              Clear All History
            </Button>
          </Box>
        )}
      </Box>
    </Drawer>
  );
};
