import React from 'react';
import { QueryProvider } from './QueryProvider';
import { MuiThemeProvider } from './MuiThemeProvider';
import { ErrorBoundary } from '@/shared';

export const AppProviders: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ErrorBoundary>
      <QueryProvider>
        <MuiThemeProvider>{children}</MuiThemeProvider>
      </QueryProvider>
    </ErrorBoundary>
  );
};
