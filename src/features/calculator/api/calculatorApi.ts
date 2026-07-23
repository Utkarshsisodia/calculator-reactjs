import { apiClient } from '@/shared';
import type { CalculationRecord } from '../types';

export interface CalculateApiPayload {
  expression: string;
}

export interface CalculateApiResponse {
  expression: string;
  result: string;
  timestamp: string;
  verifiedByServer: boolean;
}

/**
 * Calculator API Layer for server calculations and history synchronization.
 */
export const calculatorApi = {
  /**
   * Post calculation to remote server for execution/audit verification.
   */
  async calculate(payload: CalculateApiPayload): Promise<CalculateApiResponse> {
    return apiClient.post<CalculateApiPayload, CalculateApiResponse>(
      '/api/calculator/evaluate',
      payload,
      {
        expression: payload.expression,
        result: '', // will be filled by mutation hook or mock response
        timestamp: new Date().toISOString(),
        verifiedByServer: true,
      },
      350
    );
  },

  /**
   * Fetch saved calculation log history.
   */
  async fetchHistory(): Promise<CalculationRecord[]> {
    return apiClient.get<CalculationRecord[]>('/api/calculator/history', [], 250);
  },
};
