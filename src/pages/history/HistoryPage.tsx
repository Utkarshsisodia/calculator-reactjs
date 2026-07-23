import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useHistoryQuery, useClearHistoryMutation } from '@/features/history';
import { useCalculatorStore } from '@/features/calculator';
import {
  Paper,
  Box,
  Typography,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
} from '@mui/material';
import { History, Search, Trash2, ArrowLeft } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { data: history = [], isLoading } = useHistoryQuery();
  const clearMutation = useClearHistoryMutation();

  const setExpression = useCalculatorStore((s) => s.setExpression);
  const setDisplay = useCalculatorStore((s) => s.setDisplay);
  const setIsNewInput = useCalculatorStore((s) => s.setIsNewInput);

  const filteredHistory = history.filter(
    (item) =>
      item.expression.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.result.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRecall = (expression: string, result: string) => {
    setExpression(expression);
    setDisplay(result);
    setIsNewInput(true);
    navigate('/calculator');
  };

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
      <Box sx={{ display: 'flex', alignItems: 'center', justify: 'space-between', pb: 2, borderBottom: '1px solid', borderColor: 'divider', mb: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <IconButton onClick={() => navigate('/calculator')}>
            <ArrowLeft size={20} />
          </IconButton>
          <Box>
            <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <History size={22} />
              Calculation History
            </Typography>
            <Typography variant="caption" color="text.secondary">
              View and recall past calculation logs
            </Typography>
          </Box>
        </Box>

        {history.length > 0 && (
          <Button
            variant="contained"
            color="error"
            startIcon={clearMutation.isPending ? <CircularProgress size={16} color="inherit" /> : <Trash2 size={16} />}
            onClick={() => clearMutation.mutate()}
            disabled={clearMutation.isPending}
          >
            Clear History
          </Button>
        )}
      </Box>

      {/* Filter Input */}
      <TextField
        fullWidth
        placeholder="Filter calculations..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        size="small"
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <Search size={18} />
              </InputAdornment>
            ),
          },
        }}
        sx={{ mb: 2 }}
      />

      {/* History List */}
      {isLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      ) : filteredHistory.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
          <Typography variant="body2">No calculations found</Typography>
        </Box>
      ) : (
        <List sx={{ maxHeight: 400, overflowY: 'auto' }}>
          {filteredHistory.map((item) => (
            <Paper key={item.id} variant="outlined" sx={{ mb: 1 }}>
              <ListItem
                component="div"
                onClick={() => handleRecall(item.expression, item.result)}
                sx={{ cursor: 'pointer' }}
              >
                <ListItemText
                  primary={`${item.expression} = ${item.result}`}
                  secondary={`${item.timestamp} • ${item.mode}`}
                />
              </ListItem>
            </Paper>
          ))}
        </List>
      )}
    </Paper>
  );
};
