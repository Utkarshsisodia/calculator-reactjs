import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { RootLayout } from '../layouts';
import { PageLoading, RouteErrorFallback } from '@/shared';

// Route-level code splitting using React.lazy
const CalculatorPage = lazy(() =>
  import('@/pages').then((m) => ({ default: m.CalculatorPage }))
);
const ConverterPage = lazy(() =>
  import('@/pages').then((m) => ({ default: m.ConverterPage }))
);
const FinancePage = lazy(() =>
  import('@/pages').then((m) => ({ default: m.FinancePage }))
);
const GraphingPage = lazy(() =>
  import('@/pages').then((m) => ({ default: m.GraphingPage }))
);
const HistoryPage = lazy(() =>
  import('@/pages').then((m) => ({ default: m.HistoryPage }))
);
const SettingsPage = lazy(() =>
  import('@/pages').then((m) => ({ default: m.SettingsPage }))
);
const NotFoundPage = lazy(() =>
  import('@/pages').then((m) => ({ default: m.NotFoundPage }))
);

const withSuspense = (Component: React.ComponentType) => (
  <Suspense fallback={<PageLoading />}>
    <Component />
  </Suspense>
);

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      {
        index: true,
        element: <Navigate to="/calculator" replace />,
      },
      {
        path: 'calculator',
        element: withSuspense(CalculatorPage),
      },
      {
        path: 'converter',
        element: withSuspense(ConverterPage),
      },
      {
        path: 'finance',
        element: withSuspense(FinancePage),
      },
      {
        path: 'graphing',
        element: withSuspense(GraphingPage),
      },
      {
        path: 'history',
        element: withSuspense(HistoryPage),
      },
      {
        path: 'settings',
        element: withSuspense(SettingsPage),
      },
      {
        path: '*',
        element: withSuspense(NotFoundPage),
      },
    ],
  },
]);
