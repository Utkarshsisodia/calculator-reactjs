import React from 'react';
import { useToastStore } from '../../hooks/useToast';
import { Snackbar, Alert, AlertTitle } from '@mui/material';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div style={{ position: 'fixed', bottom: 20, right: 20, zIndex: 2000, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {toasts.map((toast) => (
        <Snackbar
          key={toast.id}
          open={true}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          onClose={() => removeToast(toast.id)}
          style={{ position: 'relative' }}
        >
          <Alert
            severity={toast.type}
            onClose={() => removeToast(toast.id)}
            variant="filled"
            elevation={6}
            sx={{ width: '100%', minWidth: 280, borderRadius: 3 }}
          >
            <AlertTitle font-weight="bold">{toast.title}</AlertTitle>
            {toast.message}
          </Alert>
        </Snackbar>
      ))}
    </div>
  );
};
