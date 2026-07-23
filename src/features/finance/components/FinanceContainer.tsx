import React from 'react';
import { Box, Typography } from '@mui/material';
import { useFinanceStore } from '../store/useFinanceStore';
import { FinanceTabSelector } from './FinanceTabSelector';
import { EmiCalculatorCard } from './EmiCalculatorCard';
import { CompoundCalculatorCard } from './CompoundCalculatorCard';
import { GstCalculatorCard } from './GstCalculatorCard';
import { TipSplitterCard } from './TipSplitterCard';

export const FinanceContainer: React.FC = () => {
  const {
    activeTab,
    emiPrincipal,
    emiRate,
    emiTenureYears,
    compoundInitial,
    compoundMonthly,
    compoundRate,
    compoundYears,
    gstAmount,
    gstRate,
    gstInclusive,
    tipBill,
    tipPercent,
    tipPeople,
    setActiveTab,
    setEmiInputs,
    setCompoundInputs,
    setGstInputs,
    setTipInputs,
  } = useFinanceStore();

  return (
    <Box sx={{ width: '100%', maxWidth: 840, mx: 'auto', p: { xs: 1, sm: 2 } }}>
      <Typography variant="h4" component="h1" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
        Indian Financial & Investment Suite
      </Typography>
      <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 3 }}>
        Calculate Home/Auto EMIs (in ₹ Lakhs & Cr), Mutual Fund SIP wealth, Indian GST (5%, 12%, 18%, 28%), and split dining bills.
      </Typography>

      <FinanceTabSelector activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'emi' && (
        <EmiCalculatorCard
          principal={emiPrincipal}
          rate={emiRate}
          tenureYears={emiTenureYears}
          onUpdate={setEmiInputs}
        />
      )}

      {activeTab === 'compound' && (
        <CompoundCalculatorCard
          initial={compoundInitial}
          monthly={compoundMonthly}
          rate={compoundRate}
          years={compoundYears}
          onUpdate={setCompoundInputs}
        />
      )}

      {activeTab === 'gst' && (
        <GstCalculatorCard
          amount={gstAmount}
          rate={gstRate}
          isInclusive={gstInclusive}
          onUpdate={setGstInputs}
        />
      )}

      {activeTab === 'tip' && (
        <TipSplitterCard
          bill={tipBill}
          tipPercent={tipPercent}
          people={tipPeople}
          onUpdate={setTipInputs}
        />
      )}
    </Box>
  );
};
