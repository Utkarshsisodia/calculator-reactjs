import React from 'react';
import { Paper, Box, Typography, TextField, Slider, LinearProgress, Chip } from '@mui/material';
import { calculateCompoundGrowth, formatIndianWords } from '../utils/financeCalculators';

interface CompoundCalculatorCardProps {
  initial: number;
  monthly: number;
  rate: number;
  years: number;
  onUpdate: (initial?: number, monthly?: number, rate?: number, years?: number) => void;
}

const SIP_PRESETS = [
  { name: 'Equity Mutual Fund (12% CAGR)', rate: 12, monthly: 10000, years: 15 },
  { name: 'Aggressive Fund (15% CAGR)', rate: 15, monthly: 10000, years: 15 },
  { name: 'Debt Fund / FD (7.5% p.a.)', rate: 7.5, monthly: 10000, years: 10 },
];

export const CompoundCalculatorCard: React.FC<CompoundCalculatorCardProps> = ({
  initial,
  monthly,
  rate,
  years,
  onUpdate,
}) => {
  let result;
  let errorMsg: string | null = null;

  try {
    result = calculateCompoundGrowth(initial, monthly, rate, years);
  } catch (err: unknown) {
    errorMsg = err instanceof Error ? err.message : 'Invalid Investment Inputs';
  }

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        SIP & Mutual Fund Wealth Growth Calculator (INR)
      </Typography>

      {/* SIP Presets */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, my: 1.5 }}>
        {SIP_PRESETS.map((p) => (
          <Chip
            key={p.name}
            label={p.name}
            onClick={() => onUpdate(initial, p.monthly, p.rate, p.years)}
            variant={rate === p.rate ? 'filled' : 'outlined'}
            color="success"
            clickable
            size="small"
          />
        ))}
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, my: 2 }}>
        {/* Initial Lumpsum Investment */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Initial Lumpsum Deposit (₹)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'info.main' }}>
              {formatIndianWords(initial)}
            </Typography>
          </Box>
          <TextField
            type="number"
            value={initial}
            onChange={(e) => onUpdate(parseFloat(e.target.value) || 0, monthly, rate, years)}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
          />
          <Slider
            value={initial}
            min={0}
            max={5000000}
            step={25000}
            onChange={(_, val) => onUpdate(val as number, monthly, rate, years)}
            valueLabelDisplay="auto"
            valueLabelFormat={(val) => formatIndianWords(val)}
          />
        </Box>

        {/* Monthly SIP Contribution */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Monthly SIP Contribution (₹/mo)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'success.main' }}>
              {formatIndianWords(monthly)}/mo
            </Typography>
          </Box>
          <TextField
            type="number"
            value={monthly}
            onChange={(e) => onUpdate(initial, parseFloat(e.target.value) || 0, rate, years)}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
          />
          <Slider
            value={monthly}
            min={500}
            max={200000}
            step={1000}
            onChange={(_, val) => onUpdate(initial, val as number, rate, years)}
            valueLabelDisplay="auto"
            valueLabelFormat={(val) => formatIndianWords(val)}
          />
        </Box>

        {/* Expected Annual Return Rate */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Expected Annual Return Rate (% CAGR)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {rate}% p.a.
            </Typography>
          </Box>
          <TextField
            type="number"
            value={rate}
            onChange={(e) => onUpdate(initial, monthly, parseFloat(e.target.value) || 0, years)}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
          />
          <Slider
            value={rate}
            min={1}
            max={30}
            step={0.5}
            onChange={(_, val) => onUpdate(initial, monthly, val as number, years)}
            valueLabelDisplay="auto"
          />
        </Box>

        {/* Investment Period */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Investment Duration (Years)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {years} Years
            </Typography>
          </Box>
          <TextField
            type="number"
            value={years}
            onChange={(e) => onUpdate(initial, monthly, rate, parseFloat(e.target.value) || 0)}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
          />
          <Slider
            value={years}
            min={1}
            max={40}
            step={1}
            onChange={(_, val) => onUpdate(initial, monthly, rate, val as number)}
            valueLabelDisplay="auto"
          />
        </Box>
      </Box>

      {errorMsg ? (
        <Paper variant="outlined" sx={{ p: 2, bgcolor: 'error.main', color: 'error.contrastText' }}>
          <Typography variant="body2">{errorMsg}</Typography>
        </Paper>
      ) : result ? (
        <Box sx={{ mt: 3, pt: 3, borderTop: 1, borderColor: 'divider' }}>
          {/* Total Value Result Banner */}
          <Paper
            elevation={2}
            sx={{
              p: 2.5,
              bgcolor: 'success.main',
              color: 'success.contrastText',
              borderRadius: 2,
              textAlign: 'center',
              mb: 3,
            }}
          >
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Total Projected Corpus
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', my: 0.5 }}>
              {result.formattedTotalValue}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 500 }}>
              ~ {result.indianWordsTotalValue} accumulated in {years} years
            </Typography>
          </Paper>

          {/* Breakdown Cards */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mb: 3 }}>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Total Invested Amount
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'info.main' }}>
                {result.formattedInvestedAmount}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Estimated Wealth Gain
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'success.main' }}>
                {result.formattedEstimatedReturns}
              </Typography>
            </Paper>
          </Box>

          {/* Progress Bar Distribution */}
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" color="info.main" sx={{ fontWeight: 'bold' }}>
                Invested Capital ({result.investedPercentage}%)
              </Typography>
              <Typography variant="caption" color="success.main" sx={{ fontWeight: 'bold' }}>
                Wealth Gain ({result.returnsPercentage}%)
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={result.investedPercentage}
              color="info"
              sx={{ height: 10, borderRadius: 5 }}
            />
          </Box>
        </Box>
      ) : null}
    </Paper>
  );
};
