import { useQuery } from '@tanstack/react-query';
import { converterApi } from '../api/converterApi';
import type { CurrencyRateMap } from '../types';

export const useCurrencyQuery = () => {
  return useQuery<CurrencyRateMap, Error>({
    queryKey: ['converter', 'currencies'],
    queryFn: () => converterApi.getLatestCurrencyRates(),
    staleTime: 1000 * 60 * 15, // 15 minutes cache
    gcTime: 1000 * 60 * 60, // 1 hour memory persistence
  });
};
