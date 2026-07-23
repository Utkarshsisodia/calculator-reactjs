import { useMutation, useQueryClient } from '@tanstack/react-query';
import { historyApi } from './historyApi';
import { HISTORY_QUERY_KEY } from './useHistoryQuery';
import { useToast } from '@/shared';

export const useClearHistoryMutation = () => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useToast();

  return useMutation({
    mutationFn: () => historyApi.clearHistory(),
    onSuccess: () => {
      queryClient.setQueryData(HISTORY_QUERY_KEY, []);
      queryClient.invalidateQueries({ queryKey: HISTORY_QUERY_KEY });
      showSuccess('History Cleared', 'Calculation history has been wiped.');
    },
    onError: (err: Error) => {
      showError('Failed to Clear History', err.message);
    },
  });
};
