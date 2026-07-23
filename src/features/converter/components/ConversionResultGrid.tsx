import React from 'react';
import { Paper, Typography, Box, Chip } from '@mui/material';
import type { ConversionResult } from '../types';

interface ConversionResultGridProps {
  results: ConversionResult[];
  activeFromId: string;
}

export const ConversionResultGrid: React.FC<ConversionResultGridProps> = ({
  results,
  activeFromId,
}) => {
  return (
    <Box sx={{ mt: 3, width: '100%' }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        All Category Units Breakdown
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: 2,
        }}
      >
        {results.map((res) => {
          const isSelected = res.unitId === activeFromId;

          return (
            <Paper
              key={res.unitId}
              elevation={isSelected ? 4 : 1}
              sx={{
                p: 2,
                borderRadius: 2,
                border: isSelected ? '2px solid' : '1px solid',
                borderColor: isSelected ? 'primary.main' : 'divider',
                bgcolor: isSelected ? 'action.selected' : 'background.paper',
                transition: 'all 0.2s ease-in-out',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 1,
                }}
              >
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                  {res.unitName}
                </Typography>
                <Chip
                  label={res.unitSymbol}
                  size="small"
                  color={isSelected ? 'primary' : 'default'}
                  variant={isSelected ? 'filled' : 'outlined'}
                />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 'bold', wordBreak: 'break-word' }}>
                {res.formattedValue}
              </Typography>
            </Paper>
          );
        })}
      </Box>
    </Box>
  );
};
