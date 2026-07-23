import { create } from 'zustand';
import type { ToastMessage } from '../types';

interface ToastStore {
  toasts: ToastMessage[];
  addToast: (toast: Omit<ToastMessage, 'id'>) => void;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

export const useToastStore = create<ToastStore>((set) => ({
  toasts: [],
  addToast: (toast) => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));
  },
  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
  clearToasts: () => set({ toasts: [] }),
}));

export const useToast = () => {
  const addToast = useToastStore((s) => s.addToast);
  const removeToast = useToastStore((s) => s.removeToast);

  return {
    showToast: addToast,
    showError: (title: string, message?: string) => addToast({ type: 'error', title, message }),
    showSuccess: (title: string, message?: string) => addToast({ type: 'success', title, message }),
    showInfo: (title: string, message?: string) => addToast({ type: 'info', title, message }),
    showWarning: (title: string, message?: string) => addToast({ type: 'warning', title, message }),
    removeToast,
  };
};
