import { apiClient } from '@/shared';
import type { CurrencyRateMap } from '../types';

const MOCK_CURRENCY_RATES: CurrencyRateMap = {
  base: 'USD',
  timestamp: new Date().toISOString(),
  rates: {
    USD: 1.0,
    EUR: 0.92,
    GBP: 0.78,
    JPY: 155.4,
    INR: 83.5,
    CAD: 1.37,
    AUD: 1.52,
    CHF: 0.89,
    CNY: 7.25,
  },
};

export const converterApi = {
  async getLatestCurrencyRates(): Promise<CurrencyRateMap> {
    return apiClient.get<CurrencyRateMap>('/api/converter/currencies', MOCK_CURRENCY_RATES, 250);
  },
};
