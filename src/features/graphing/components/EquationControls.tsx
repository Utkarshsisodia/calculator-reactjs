import React from 'react';
import {
  Paper,
  Box,
  Typography,
  TextField,
  IconButton,
  Button,
  Tooltip,
  Switch,
} from '@mui/material';
import { Plus, Trash2, Eye, EyeOff } from 'lucide-react';
import type { EquationConfig } from '../types';

interface EquationControlsProps {
  equations: EquationConfig[];
  onAddEquation: () => void;
  onUpdateEquation: (id: string, updates: Partial<EquationConfig>) => void;
  onToggleVisibility: (id: string) => void;
  onRemoveEquation: (id: string) => void;
}

export const EquationControls: React.FC<EquationControlsProps> = ({
  equations,
  onAddEquation,
  onUpdateEquation,
  onToggleVisibility,
  onRemoveEquation,
}) => {
  return (
    <Paper elevation={3} sx={{ p: 2.5, borderRadius: 2, mb: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          Plotted Equations (y = f(x))
        </Typography>
        <Button
          variant="contained"
          size="small"
          startIcon={<Plus size={16} />}
          onClick={() => onAddEquation()}
        >
          Add Function
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {equations.map((eq, index) => (
          <Box
            key={eq.id}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              p: 1.5,
              borderRadius: 1.5,
              border: '1px solid',
              borderColor: 'divider',
              bgcolor: 'background.paper',
            }}
          >
            {/* Color Badge */}
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                bgcolor: eq.color,
                flexShrink: 0,
              }}
            />

            <Typography variant="body2" sx={{ fontWeight: 'bold', minWidth: 35 }}>
              f{index + 1}(x) =
            </Typography>

            {/* Equation Input Field */}
            <TextField
              size="small"
              value={typeof eq.expression === 'string' ? eq.expression : ''}
              onChange={(e) => onUpdateEquation(eq.id, { expression: e.target.value })}
              placeholder="e.g. sin(x), x^2 - 4"
              fullWidth
              variant="outlined"
            />

            {/* Visibility Toggle */}
            <Tooltip title={eq.visible ? 'Hide Function' : 'Show Function'}>
              <IconButton onClick={() => onToggleVisibility(eq.id)} color={eq.visible ? 'primary' : 'default'}>
                {eq.visible ? <Eye size={18} /> : <EyeOff size={18} />}
              </IconButton>
            </Tooltip>

            <Switch
              size="small"
              checked={eq.visible}
              onChange={() => onToggleVisibility(eq.id)}
            />

            {/* Delete Button */}
            {equations.length > 1 && (
              <Tooltip title="Remove Function">
                <IconButton onClick={() => onRemoveEquation(eq.id)} color="error" size="small">
                  <Trash2 size={18} />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        ))}
      </Box>
    </Paper>
  );
};
