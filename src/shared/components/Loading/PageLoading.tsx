import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

export const PageLoading: React.FC = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        gap: 2,
      }}
    >
      <CircularProgress size={40} color="primary" />
      <Typography variant="caption" color="text.secondary">
        Loading route page...
      </Typography>
    </Box>
  );
};
