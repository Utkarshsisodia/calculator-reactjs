import React from 'react';
import { useSettingsStore } from '../store/useSettingsStore';
import type { ThemeMode } from '@/shared';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Slider,
  IconButton,
  Paper,
} from '@mui/material';
import { Settings, X, Moon, Sun } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { theme, precision, setTheme, setPrecision } = useSettingsStore();

  const themes: { id: ThemeMode; label: string; icon: React.ReactNode }[] = [
    { id: 'dark', label: 'Dark Mode', icon: <Moon size={18} color="#38bdf8" /> },
    { id: 'light', label: 'Light Mode', icon: <Sun size={18} color="#fbbf24" /> },
  ];

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      fullWidth
      maxWidth="xs"
      slotProps={{
        paper: {
          sx: { borderRadius: 4, p: 1 },
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 1 }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}>
          <Settings size={20} color="#0284c7" />
          Preferences
        </Typography>
        <IconButton onClick={onClose} size="small">
          <X size={18} />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {/* Theme */}
        <Box sx={{ mb: 3 }}>
          <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', textTransform: 'uppercase', mb: 1, display: 'block' }}>
            Theme Palette
          </Typography>
          <RadioGroup value={theme} onChange={(e) => setTheme(e.target.value as ThemeMode)}>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5 }}>
              {themes.map((t) => (
                <Paper
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  sx={{
                    p: 1.5,
                    borderRadius: 3,
                    cursor: 'pointer',
                    border: '2px solid',
                    borderColor: theme === t.id ? 'primary.main' : 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                  }}
                >
                  {t.icon}
                  <Typography variant="body2" sx={{ fontWeight: '600', flex: 1 }}>
                    {t.label}
                  </Typography>
                  <FormControlLabel value={t.id} control={<Radio size="small" />} label="" sx={{ m: 0 }} />
                </Paper>
              ))}
            </Box>
          </RadioGroup>
        </Box>

        {/* Precision */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 'bold', textTransform: 'uppercase' }}>
              Decimal Precision
            </Typography>
            <Typography variant="caption" color="primary.main" sx={{ fontWeight: 'bold' }}>
              {precision} Digits
            </Typography>
          </Box>
          <Slider
            value={precision}
            min={2}
            max={12}
            onChange={(_, val) => setPrecision(val as number)}
            size="small"
          />
        </Box>
      </DialogContent>
    </Dialog>
  );
};
