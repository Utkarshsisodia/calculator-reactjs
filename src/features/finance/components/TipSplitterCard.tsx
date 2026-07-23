import React from 'react';
import { Paper, Box, Typography, TextField, Chip, ButtonGroup, Button } from '@mui/material';
import { Users, Plus, Minus } from 'lucide-react';
import { calculateTipSplit } from '../utils/financeCalculators';

interface TipSplitterCardProps {
  bill: number;
  tipPercent: number;
  people: number;
  onUpdate: (bill?: number, tipPercent?: number, people?: number) => void;
}

const PRESET_TIPS = [0, 5, 10, 15, 20];

export const TipSplitterCard: React.FC<TipSplitterCardProps> = ({
  bill,
  tipPercent,
  people,
  onUpdate,
}) => {
  let result;
  let errorMsg: string | null = null;

  try {
    result = calculateTipSplit(bill, tipPercent, people);
  } catch (err: unknown) {
    errorMsg = err instanceof Error ? err.message : 'Invalid Tip Splitter Inputs';
  }

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        Dining & Hotel Bill Splitter (INR)
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, my: 2 }}>
        {/* Bill Amount Input */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Total Restaurant Bill (₹)
          </Typography>
          <TextField
            type="number"
            value={bill}
            onChange={(e) => onUpdate(parseFloat(e.target.value) || 0, tipPercent, people)}
            fullWidth
            size="small"
            placeholder="e.g. 2500"
          />
        </Box>

        {/* Tip Percentage Quick Preset Chips */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Select Tip Percentage (%)
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
            {PRESET_TIPS.map((pct) => (
              <Chip
                key={pct}
                label={pct === 0 ? 'No Tip (0%)' : `${pct}%`}
                onClick={() => onUpdate(bill, pct, people)}
                color={tipPercent === pct ? 'primary' : 'default'}
                variant={tipPercent === pct ? 'filled' : 'outlined'}
                clickable
              />
            ))}
          </Box>
          <TextField
            type="number"
            label="Custom Tip %"
            value={tipPercent}
            onChange={(e) => onUpdate(bill, parseFloat(e.target.value) || 0, people)}
            size="small"
            sx={{ maxWidth: 160 }}
          />
        </Box>

        {/* Number of People Counter */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Number of Friends / Guests
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <ButtonGroup variant="outlined" color="primary">
              <Button
                onClick={() => onUpdate(bill, tipPercent, Math.max(1, people - 1))}
                disabled={people <= 1}
              >
                <Minus size={16} />
              </Button>
              <Button disabled sx={{ color: 'text.primary', fontWeight: 'bold' }}>
                <Users size={16} style={{ marginRight: 6 }} /> {people} {people === 1 ? 'Person' : 'People'}
              </Button>
              <Button onClick={() => onUpdate(bill, tipPercent, people + 1)}>
                <Plus size={16} />
              </Button>
            </ButtonGroup>
          </Box>
        </Box>
      </Box>

      {errorMsg ? (
        <Paper variant="outlined" sx={{ p: 2, bgcolor: 'error.main', color: 'error.contrastText' }}>
          <Typography variant="body2">{errorMsg}</Typography>
        </Paper>
      ) : result ? (
        <Box sx={{ mt: 3, pt: 3, borderTop: 1, borderColor: 'divider' }}>
          {/* Per Person Result Banner */}
          <Paper
            elevation={2}
            sx={{
              p: 2.5,
              bgcolor: 'primary.dark',
              color: 'primary.contrastText',
              borderRadius: 2,
              textAlign: 'center',
              mb: 3,
            }}
          >
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Total Amount Per Person
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', my: 0.5 }}>
              {result.formattedPerPersonAmount}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.8 }}>
              Includes {result.formattedTipPerPerson} tip per person
            </Typography>
          </Paper>

          {/* Breakdown Cards */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Total Tip Amount ({tipPercent}%)
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                {result.formattedTipAmount}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Total Bill Including Tip
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {result.formattedTotalAmount}
              </Typography>
            </Paper>
          </Box>
        </Box>
      ) : null}
    </Paper>
  );
};
