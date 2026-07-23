import React, { useMemo } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { useSettingsStore } from '@/features/settings';

export const MuiThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const themeMode = useSettingsStore((s) => s.theme);

  // Pure default Material UI theme with mode toggle ('light' | 'dark')
  const theme = useMemo(() => {
    const mode = themeMode === 'light' ? 'light' : 'dark';
    return createTheme({
      palette: {
        mode,
      },
    });
  }, [themeMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
