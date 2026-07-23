import React from 'react';
import { Paper, Box, Typography, TextField, Slider, LinearProgress, Chip } from '@mui/material';
import { calculateLoanEmi, formatIndianWords } from '../utils/financeCalculators';

interface EmiCalculatorCardProps {
  principal: number;
  rate: number;
  tenureYears: number;
  onUpdate: (principal?: number, rate?: number, tenure?: number) => void;
}

const LOAN_PRESETS = [
  { name: 'Home Loan', rate: 8.5, tenure: 20, amount: 5000000 },
  { name: 'Car Loan', rate: 9.2, tenure: 5, amount: 1000000 },
  { name: 'Personal Loan', rate: 11.5, tenure: 3, amount: 500000 },
];

export const EmiCalculatorCard: React.FC<EmiCalculatorCardProps> = ({
  principal,
  rate,
  tenureYears,
  onUpdate,
}) => {
  let result;
  let errorMsg: string | null = null;

  try {
    result = calculateLoanEmi(principal, rate, tenureYears);
  } catch (err: unknown) {
    errorMsg = err instanceof Error ? err.message : 'Invalid Loan Inputs';
  }

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2, mb: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
        Indian Loan EMI Calculator (Home, Car & Personal)
      </Typography>

      {/* Quick Loan Presets */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, my: 1.5 }}>
        {LOAN_PRESETS.map((p) => (
          <Chip
            key={p.name}
            label={`${p.name} (${p.rate}%, ${p.tenure} yrs)`}
            onClick={() => onUpdate(p.amount, p.rate, p.tenure)}
            variant={rate === p.rate && tenureYears === p.tenure ? 'filled' : 'outlined'}
            color="primary"
            clickable
            size="small"
          />
        ))}
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, my: 2 }}>
        {/* Principal Input & Slider */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Principal Loan Amount (₹)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
              {formatIndianWords(principal)}
            </Typography>
          </Box>
          <TextField
            type="number"
            value={principal}
            onChange={(e) => onUpdate(parseFloat(e.target.value) || 0, rate, tenureYears)}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
          />
          <Slider
            value={principal}
            min={100000}
            max={20000000}
            step={100000}
            onChange={(_, val) => onUpdate(val as number, rate, tenureYears)}
            valueLabelDisplay="auto"
            valueLabelFormat={(val) => formatIndianWords(val)}
          />
        </Box>

        {/* Interest Rate Input & Slider */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Annual Interest Rate (% p.a.)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {rate}% p.a.
            </Typography>
          </Box>
          <TextField
            type="number"
            value={rate}
            onChange={(e) => onUpdate(principal, parseFloat(e.target.value) || 0, tenureYears)}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
          />
          <Slider
            value={rate}
            min={5}
            max={24}
            step={0.1}
            onChange={(_, val) => onUpdate(principal, val as number, tenureYears)}
            valueLabelDisplay="auto"
          />
        </Box>

        {/* Loan Tenure Input & Slider */}
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" color="text.secondary">
              Loan Tenure (Years)
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {tenureYears} Years ({tenureYears * 12} Months)
            </Typography>
          </Box>
          <TextField
            type="number"
            value={tenureYears}
            onChange={(e) => onUpdate(principal, rate, parseFloat(e.target.value) || 0)}
            fullWidth
            size="small"
            sx={{ mb: 1 }}
          />
          <Slider
            value={tenureYears}
            min={1}
            max={30}
            step={1}
            onChange={(_, val) => onUpdate(principal, rate, val as number)}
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
          {/* Monthly EMI Result Banner */}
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
              Equated Monthly Installment (EMI)
            </Typography>
            <Typography variant="h3" sx={{ fontWeight: 'bold', my: 0.5 }}>
              {result.formattedMonthlyEmi}
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 500 }}>
              ~ {result.indianWordsEmi}/month payable for {tenureYears * 12} months
            </Typography>
          </Paper>

          {/* Breakdown Cards */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 2, mb: 3 }}>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Principal Loan Amount
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                {result.formattedTotalPrincipal}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Total Interest Payable
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'secondary.main' }}>
                {result.formattedTotalInterest}
              </Typography>
            </Paper>
            <Paper variant="outlined" sx={{ p: 2, textAlign: 'center' }}>
              <Typography variant="caption" color="text.secondary">
                Total Amount Payable
              </Typography>
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                {result.formattedTotalPayment}
              </Typography>
            </Paper>
          </Box>

          {/* Progress Bar Distribution */}
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" color="primary.main" sx={{ fontWeight: 'bold' }}>
                Principal ({result.principalPercentage}%)
              </Typography>
              <Typography variant="caption" color="secondary.main" sx={{ fontWeight: 'bold' }}>
                Interest ({result.interestPercentage}%)
              </Typography>
            </Box>
            <LinearProgress
              variant="determinate"
              value={result.principalPercentage}
              sx={{ height: 10, borderRadius: 5 }}
            />
          </Box>
        </Box>
      ) : null}
    </Paper>
  );
};
