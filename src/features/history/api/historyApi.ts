import { apiClient } from '@/shared';
import type { CalculationRecord, CalculatorMode } from '@/features/calculator';

// Mock server-side database storage for persisted calculation records
let mockHistoryDatabase: CalculationRecord[] = [];

export interface SaveCalculationPayload {
  expression: string;
  result: string;
  mode: CalculatorMode;
}

export const historyApi = {
  async getHistory(): Promise<CalculationRecord[]> {
    return apiClient.get<CalculationRecord[]>('/api/history', mockHistoryDatabase, 200);
  },

  async saveCalculation(payload: SaveCalculationPayload): Promise<CalculationRecord> {
    const record: CalculationRecord = {
      id: Math.random().toString(36).substring(2, 9),
      expression: payload.expression,
      result: payload.result,
      timestamp: new Date().toLocaleTimeString(),
      mode: payload.mode,
    };

    mockHistoryDatabase = [record, ...mockHistoryDatabase].slice(0, 50);
    return apiClient.post('/api/history/save', payload, record, 200);
  },

  async clearHistory(): Promise<{ success: boolean }> {
    mockHistoryDatabase = [];
    return apiClient.post('/api/history/clear', {}, { success: true }, 150);
  },
};
