export type ConversionCategory =
  | 'length'
  | 'mass'
  | 'temperature'
  | 'volume'
  | 'area'
  | 'speed'
  | 'currency';

export interface UnitDefinition {
  id: string;
  name: string;
  symbol: string;
  ratioToBase: number; // Ratio relative to standard base unit
}

export interface ConversionResult {
  unitId: string;
  unitName: string;
  unitSymbol: string;
  value: number;
  formattedValue: string;
}

export interface CurrencyRateMap {
  base: string;
  timestamp: string;
  rates: Record<string, number>;
}
