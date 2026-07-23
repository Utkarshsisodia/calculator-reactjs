export type ThemeMode = 'dark' | 'light' | 'cyberpunk' | 'neon';

export interface ToastMessage {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message?: string;
  duration?: number;
}
