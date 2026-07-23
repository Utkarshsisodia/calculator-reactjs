import { ApiError } from './errors';

export interface ApiResponse<T> {
  data: T;
  status: number;
  message?: string;
}

/**
 * Shared API Client simulating REST requests with latency simulation and error handling.
 */
export const apiClient = {
  async get<T>(path: string, mockData?: T, simulatedDelay = 200): Promise<T> {
    await new Promise((resolve) => setTimeout(resolve, simulatedDelay));

    // Simulate endpoint checking if needed
    if (path.includes('error-trigger')) {
      throw new ApiError('Failed to fetch data from remote server', 500, 'FETCH_FAILED');
    }

    if (mockData !== undefined) {
      return mockData;
    }

    throw new ApiError(`Resource not found at ${path}`, 404, 'NOT_FOUND');
  },

  async post<T, R>(path: string, payload: T, mockResponse?: R, simulatedDelay = 300): Promise<R> {
    await new Promise((resolve) => setTimeout(resolve, simulatedDelay));

    if (path.includes('fail')) {
      throw new ApiError('Remote calculation service unavailable', 503, 'SERVICE_UNAVAILABLE');
    }

    if (mockResponse !== undefined) {
      return mockResponse;
    }

    return (payload as unknown) as R;
  },
};
