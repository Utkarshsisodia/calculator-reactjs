import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useSettingsStore } from '@/features/settings';
import type { ThemeMode } from '@/shared';
import {
  Paper,
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Slider,
  Switch,
  IconButton,
  Button,
} from '@mui/material';
import { Settings, ArrowLeft, RotateCcw, Volume2 } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const navigate = useNavigate();
  const { theme, precision, soundEnabled, setTheme, setPrecision, toggleSound } = useSettingsStore();

  return (
    <Paper
      elevation={3}
      sx={{
        width: '100%',
        maxWidth: 600,
        p: 4,
        my: 2,
      }}
    >
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', pb: 2, borderBottom: '1px solid', borderColor: 'divider', mb: 3, gap: 2 }}>
        <IconButton onClick={() => navigate('/calculator')}>
          <ArrowLeft size={20} />
        </IconButton>
        <Box>
          <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Settings size={22} />
            Settings & Preferences
          </Typography>
          <Typography variant="caption" color="text.secondary">
            Toggle Material UI Theme Mode and adjust options
          </Typography>
        </Box>
      </Box>

      {/* Theme Mode Selection */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>
          THEME PALETTE
        </Typography>
        <RadioGroup value={theme} onChange={(e) => setTheme(e.target.value as ThemeMode)}>
          <FormControlLabel value="dark" control={<Radio />} label="Dark Mode" />
          <FormControlLabel value="light" control={<Radio />} label="Light Mode" />
        </RadioGroup>
      </Box>

      {/* Decimal Precision */}
      <Paper variant="outlined" sx={{ p: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
          <Typography variant="subtitle2">Decimal Rounding Precision</Typography>
          <Typography variant="body2" color="primary">{precision} Digits</Typography>
        </Box>
        <Slider
          value={precision}
          min={2}
          max={12}
          step={1}
          onChange={(_, val) => setPrecision(val as number)}
          valueLabelDisplay="auto"
        />
      </Paper>

      {/* Sound Switch */}
      <Paper variant="outlined" sx={{ p: 2, mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Volume2 size={20} />
          <Typography variant="subtitle2">Keypad Sound Feedback</Typography>
        </Box>
        <Switch checked={soundEnabled} onChange={toggleSound} color="primary" />
      </Paper>

      {/* Reset */}
      <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="text"
          color="inherit"
          startIcon={<RotateCcw size={16} />}
          onClick={() => {
            setTheme('dark');
            setPrecision(8);
          }}
        >
          Reset Defaults
        </Button>
      </Box>
    </Paper>
  );
};
