import { useQuery } from '@tanstack/react-query';
import { historyApi } from './historyApi';

export const HISTORY_QUERY_KEY = ['history'] as const;

export const useHistoryQuery = () => {
  return useQuery({
    queryKey: HISTORY_QUERY_KEY,
    queryFn: () => historyApi.getHistory(),
    staleTime: 1000 * 60 * 2, // 2 minutes
  });
};
