import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Paper, Typography, Button } from '@mui/material';
import { Compass, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Paper
      elevation={4}
      sx={{
        p: 6,
        borderRadius: 5,
        border: '1px solid',
        borderColor: 'divider',
        maxWidth: 440,
        width: '100%',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
        my: 4,
      }}
    >
      <Compass size={56} color="#0284c7" />
      <Typography variant="h4" color="primary" sx={{ fontWeight: 'bold' }}>
        404 Not Found
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        The route page you are looking for does not exist or has been moved.
      </Typography>
      <Button
        variant="contained"
        color="primary"
        startIcon={<Home size={18} />}
        onClick={() => navigate('/calculator')}
        sx={{ borderRadius: 3, px: 3 }}
      >
        Return to Calculator
      </Button>
    </Paper>
  );
};
