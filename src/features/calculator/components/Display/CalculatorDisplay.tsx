import React from 'react';
import { Paper, Box, Typography, Chip } from '@mui/material';
import { AlertCircle } from 'lucide-react';

interface CalculatorDisplayProps {
  expression: string;
  display: string;
  error: string | null;
  memory: number;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  expression,
  display,
  error,
  memory,
}) => {
  return (
    <Paper
      variant="outlined"
      sx={{
        p: 2,
        minHeight: 120,
        display: 'flex',
        flexDirection: 'column',
        justify: 'space-between',
      }}
    >
      {/* Memory & Expression Bar */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          {memory !== 0 && (
            <Chip
              label={`M (${memory})`}
              size="small"
              color="primary"
              variant="outlined"
            />
          )}
        </Box>
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'right' }}>
          {expression || '\u00A0'}
        </Typography>
      </Box>

      {/* Output / Error */}
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', mt: 1 }}>
        {error ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'error.main' }}>
            <AlertCircle size={20} />
            <Typography variant="h6">{error}</Typography>
          </Box>
        ) : (
          <Typography
            variant={display.length > 12 ? 'h5' : display.length > 8 ? 'h4' : 'h3'}
            sx={{ textAlign: 'right', wordBreak: 'break-all' }}
          >
            {display}
          </Typography>
        )}
      </Box>
    </Paper>
  );
};
