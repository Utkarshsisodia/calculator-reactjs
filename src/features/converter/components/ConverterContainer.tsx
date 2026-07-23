import React from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import { useConverterStore } from '../store/useConverterStore';
import { useCurrencyQuery } from '../hooks/useCurrencyQuery';
import { UNIT_DATABASE, convertSingleValue, convertToAllUnits } from '../utils/units';
import { CategorySelector } from './CategorySelector';
import { UnitInputCard } from './UnitInputCard';
import { ConversionResultGrid } from './ConversionResultGrid';

export const ConverterContainer: React.FC = () => {
  const {
    category,
    fromUnitId,
    toUnitId,
    inputValue,
    setCategory,
    setFromUnitId,
    setToUnitId,
    setInputValue,
    swapUnits,
  } = useConverterStore();

  // Async FX Currency query via TanStack Query v5
  const { data: currencyData, isLoading, isError, error } = useCurrencyQuery();

  const numVal = parseFloat(inputValue) || 0;
  const availableUnits = UNIT_DATABASE[category] || [];
  const ratesMap = category === 'currency' ? currencyData?.rates : undefined;

  const singleConvertedValue = convertSingleValue(
    numVal,
    category,
    fromUnitId,
    toUnitId,
    ratesMap
  ).toFixed(4);

  const allConvertedResults = convertToAllUnits(
    numVal,
    category,
    fromUnitId,
    6,
    ratesMap
  );

  return (
    <Box sx={{ width: '100%', maxWidth: 840, mx: 'auto', p: { xs: 1, sm: 2 } }}>
      <Typography variant="h4" component="h1" align="center" gutterBottom sx={{ fontWeight: 'bold' }}>
        Unit & Currency Converter
      </Typography>
      <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 3 }}>
        Convert length, mass, temperature, volume, area, speed, and real-time exchange rates.
      </Typography>

      <CategorySelector category={category} onCategoryChange={setCategory} />

      {category === 'currency' && isLoading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress size={32} />
        </Box>
      )}

      {category === 'currency' && isError && (
        <Alert severity="error" sx={{ mb: 3 }}>
          Failed to load exchange rates: {error?.message || 'Unknown error'}
        </Alert>
      )}

      <UnitInputCard
        inputValue={inputValue}
        onInputChange={setInputValue}
        fromUnitId={fromUnitId}
        onFromUnitChange={setFromUnitId}
        toUnitId={toUnitId}
        onToUnitChange={setToUnitId}
        units={availableUnits}
        convertedValue={singleConvertedValue}
        onSwap={swapUnits}
      />

      <ConversionResultGrid results={allConvertedResults} activeFromId={fromUnitId} />
    </Box>
  );
};
