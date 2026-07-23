import type { ConversionCategory, UnitDefinition, ConversionResult } from '../types';
import { formatNumber } from '@/features/calculator';

// Standardized Unit Database per category
export const UNIT_DATABASE: Record<ConversionCategory, UnitDefinition[]> = {
  length: [
    { id: 'm', name: 'Meter', symbol: 'm', ratioToBase: 1 },
    { id: 'km', name: 'Kilometer', symbol: 'km', ratioToBase: 1000 },
    { id: 'cm', name: 'Centimeter', symbol: 'cm', ratioToBase: 0.01 },
    { id: 'mm', name: 'Millimeter', symbol: 'mm', ratioToBase: 0.001 },
    { id: 'mi', name: 'Mile', symbol: 'mi', ratioToBase: 1609.344 },
    { id: 'yd', name: 'Yard', symbol: 'yd', ratioToBase: 0.9144 },
    { id: 'ft', name: 'Foot', symbol: 'ft', ratioToBase: 0.3048 },
    { id: 'in', name: 'Inch', symbol: 'in', ratioToBase: 0.0254 },
  ],
  mass: [
    { id: 'kg', name: 'Kilogram', symbol: 'kg', ratioToBase: 1 },
    { id: 'g', name: 'Gram', symbol: 'g', ratioToBase: 0.001 },
    { id: 'mg', name: 'Milligram', symbol: 'mg', ratioToBase: 0.000001 },
    { id: 'lb', name: 'Pound', symbol: 'lb', ratioToBase: 0.45359237 },
    { id: 'oz', name: 'Ounce', symbol: 'oz', ratioToBase: 0.028349523125 },
    { id: 't', name: 'Metric Ton', symbol: 't', ratioToBase: 1000 },
  ],
  temperature: [
    { id: 'c', name: 'Celsius', symbol: '°C', ratioToBase: 1 },
    { id: 'f', name: 'Fahrenheit', symbol: '°F', ratioToBase: 1 },
    { id: 'k', name: 'Kelvin', symbol: 'K', ratioToBase: 1 },
  ],
  volume: [
    { id: 'l', name: 'Liter', symbol: 'L', ratioToBase: 1 },
    { id: 'ml', name: 'Milliliter', symbol: 'mL', ratioToBase: 0.001 },
    { id: 'gal', name: 'Gallon (US)', symbol: 'gal', ratioToBase: 3.78541 },
    { id: 'qt', name: 'Quart (US)', symbol: 'qt', ratioToBase: 0.946353 },
    { id: 'pt', name: 'Pint (US)', symbol: 'pt', ratioToBase: 0.473176 },
    { id: 'floz', name: 'Fluid Ounce (US)', symbol: 'fl oz', ratioToBase: 0.0295735 },
  ],
  area: [
    { id: 'sqm', name: 'Square Meter', symbol: 'm²', ratioToBase: 1 },
    { id: 'sqkm', name: 'Square Kilometer', symbol: 'km²', ratioToBase: 1000000 },
    { id: 'sqft', name: 'Square Foot', symbol: 'ft²', ratioToBase: 0.092903 },
    { id: 'acre', name: 'Acre', symbol: 'ac', ratioToBase: 4046.86 },
    { id: 'ha', name: 'Hectare', symbol: 'ha', ratioToBase: 10000 },
  ],
  speed: [
    { id: 'mps', name: 'Meters per second', symbol: 'm/s', ratioToBase: 1 },
    { id: 'kph', name: 'Kilometers per hour', symbol: 'km/h', ratioToBase: 0.277778 },
    { id: 'mph', name: 'Miles per hour', symbol: 'mph', ratioToBase: 0.44704 },
    { id: 'knot', name: 'Knot', symbol: 'kn', ratioToBase: 0.514444 },
  ],
  currency: [
    { id: 'USD', name: 'US Dollar', symbol: '$', ratioToBase: 1 },
    { id: 'EUR', name: 'Euro', symbol: '€', ratioToBase: 1.08 },
    { id: 'GBP', name: 'British Pound', symbol: '£', ratioToBase: 1.27 },
    { id: 'JPY', name: 'Japanese Yen', symbol: '¥', ratioToBase: 0.0064 },
    { id: 'INR', name: 'Indian Rupee', symbol: '₹', ratioToBase: 0.012 },
    { id: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', ratioToBase: 0.73 },
    { id: 'AUD', name: 'Australian Dollar', symbol: 'A$', ratioToBase: 0.65 },
    { id: 'CHF', name: 'Swiss Franc', symbol: 'CHF', ratioToBase: 1.12 },
    { id: 'CNY', name: 'Chinese Yuan', symbol: 'CN¥', ratioToBase: 0.14 },
  ],
};

/**
 * Converts a temperature value directly between scale types
 */
const convertTemperature = (val: number, fromId: string, toId: string): number => {
  if (fromId === toId) return val;

  // Convert from source to Celsius first
  let celsius = val;
  if (fromId === 'f') celsius = ((val - 32) * 5) / 9;
  if (fromId === 'k') celsius = val - 273.15;

  // Convert Celsius to target unit
  if (toId === 'c') return celsius;
  if (toId === 'f') return (celsius * 9) / 5 + 32;
  if (toId === 'k') return celsius + 273.15;

  return celsius;
};

/**
 * Pure evaluation function converting an input quantity from a source unit to a target unit.
 */
export const convertSingleValue = (
  value: number,
  category: ConversionCategory,
  fromId: string,
  toId: string,
  currencyRates?: Record<string, number>
): number => {
  if (isNaN(value)) return 0;
  if (fromId === toId) return value;

  if (category === 'temperature') {
    return convertTemperature(value, fromId, toId);
  }

  if (category === 'currency' && currencyRates) {
    const fromRate = currencyRates[fromId] || 1;
    const toRate = currencyRates[toId] || 1;
    // Value in USD = value / fromRate; Value in target = (value / fromRate) * toRate
    return (value / fromRate) * toRate;
  }

  const units = UNIT_DATABASE[category] || [];
  const fromUnit = units.find((u) => u.id === fromId);
  const toUnit = units.find((u) => u.id === toId);

  if (!fromUnit || !toUnit) return value;

  const baseValue = value * fromUnit.ratioToBase;
  return baseValue / toUnit.ratioToBase;
};

/**
 * Computes live conversion values for ALL units within a category simultaneously.
 */
export const convertToAllUnits = (
  value: number,
  category: ConversionCategory,
  fromId: string,
  precision = 6,
  currencyRates?: Record<string, number>
): ConversionResult[] => {
  const units = UNIT_DATABASE[category] || [];

  return units.map((unit) => {
    const rawValue = convertSingleValue(value, category, fromId, unit.id, currencyRates);
    return {
      unitId: unit.id,
      unitName: unit.name,
      unitSymbol: unit.symbol,
      value: rawValue,
      formattedValue: formatNumber(rawValue, precision),
    };
  });
};
