import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useToast } from '@/shared';
import { historyApi, HISTORY_QUERY_KEY } from '@/features/history';
import type { SaveCalculationPayload } from '@/features/history';
import type { CalculationRecord } from '../types';

export const useCalculateMutation = () => {
  const queryClient = useQueryClient();
  const { showError } = useToast();

  return useMutation<CalculationRecord, Error, SaveCalculationPayload>({
    mutationFn: (payload) => historyApi.saveCalculation(payload),
    onSuccess: () => {
      // Invalidate history query so UI updates reactively across pages/drawers
      queryClient.invalidateQueries({ queryKey: HISTORY_QUERY_KEY });
    },
    onError: (error) => {
      showError('Remote History Sync Failed', error.message);
    },
  });
};
