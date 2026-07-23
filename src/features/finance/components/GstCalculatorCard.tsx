import React from 'react';
import { Paper, Box, Typography, TextField, Chip, Switch, FormControlLabel } from '@mui/material';
import { calculateGst } from '../utils/financeCalculators';

interface GstCalculatorCardProps {
  amount: number;
  rate: number;
  isInclusive: boolean;
  onUpdate: (amount?: number, rate?: number, isInclusive?: boolean) => void;
}

const GST_SLABS = [5, 12, 18, 28];

export const GstCalculatorCard: React.FC<GstCalculatorCardProps> = ({
  amount,
  rate,
  isInclusive,
  onUpdate,
}) => {
  let result;
  let errorMsg: string | null = null;

  try {
    result = calculateGst(amount, rate, isInclusive);
  } catch (err: unknown) {
    errorMsg = err instanceof Error ? err.message : 'Invalid GST Inputs';
  }

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        Indian Goods & Services Tax (GST) Calculator
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, my: 2 }}>
        {/* Base Amount Input */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {isInclusive ? 'Gross Amount (GST Inclusive)' : 'Net Amount (GST Exclusive)'} (₹)
          </Typography>
          <TextField
            type="number"
            value={amount}
            onChange={(e) => onUpdate(parseFloat(e.target.value) || 0, rate, isInclusive)}
            fullWidth
            size="small"
          />
        </Box>

        {/* GST Inclusive vs Exclusive Toggle */}
        <Box>
          <FormControlLabel
            control={
              <Switch
                checked={isInclusive}
                onChange={(e) => onUpdate(amount, rate, e.target.checked)}
                color="primary"
              />
            }
            label={
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                {isInclusive ? 'GST Inclusive (Remove GST)' : 'GST Exclusive (Add GST)'}
              </Typography>
            }
          />
        </Box>

        {/* GST Rate Slab Chips */}
        <Box>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            Select Indian GST Tax Rate Slab (%)
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 1 }}>
            {GST_SLABS.map((slab) => (
              <Chip
                key={slab}
                label={`${slab}% GST`}
                onClick={() => onUpdate(amount, slab, isInclusive)}
                color={rate === slab ? 'primary' : 'default'}
                variant={rate === slab ? 'filled' : 'outlined'}
                clickable
              />
            ))}
          </Box>
          <TextField
            type="number"
            label="Custom GST Rate %"
            value={rate}
            onChange={(e) => onUpdate(amount, parseFloat(e.target.value) || 0, isInclusive)}
            size="small"
            sx={{ maxWidth: 180, mt: 1 }}
          />
        </Box>
      </Box>

      {errorMsg ? (
        <Paper variant="outlined" sx={{ p: 2, bgcolor: 'error.main', color: 'error.contrastText' }}>
          <Typography variant="body2">{errorMsg}</Typography>
        </Paper>
      ) : result ? (
        <Box sx={{ mt: 3, pt: 3, borderTop: 1, borderColor: 'divider' }}>
          {/* Total Gross Result Banner */}
          <Paper
            elevation={2}
            sx={{
              p: 2.5,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              borderRadius: 2,
              textAlign: 'center',
              mb: 3,
            }}
          >
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Total Gross Amount Payable
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', my: 0.5 }}>
              {result.formattedGrossAmount}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              Includes {result.formattedGstAmount} total GST ({rate}%)
            </Typography>
          </Paper>

          {/* Tax Breakdown Grid */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2 }}>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Net Pre-Tax Amount
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {result.formattedNetAmount}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                CGST (Central {rate / 2}%)
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'info.main' }}>
                {result.formattedCgstAmount}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                SGST (State {rate / 2}%)
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                {result.formattedSgstAmount}
              </Typography>
            </Paper>
          </Box>
        </Box>
      ) : null}
    </Paper>
  );
};
