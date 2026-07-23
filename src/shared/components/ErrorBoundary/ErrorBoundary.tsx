import React, { Component, type ErrorInfo, type ReactNode } from 'react';
import { useRouteError, useNavigate } from 'react-router-dom';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { GlobalError } from '../../api/errors';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    const globalErr = error instanceof GlobalError ? error : new GlobalError(error.message);
    return { hasError: true, error: globalErr };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Unhandled Global Application Error caught by ErrorBoundary:', error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="flex flex-col items-center justify-center p-8 bg-slate-900 text-white rounded-2xl border border-red-500/30 shadow-2xl max-w-md mx-auto my-12 text-center">
          <AlertTriangle className="w-16 h-16 text-red-400 mb-4 animate-bounce" />
          <h2 className="text-xl font-bold mb-2">Global System Error</h2>
          <p className="text-sm text-slate-400 mb-6">
            {this.state.error?.message || 'An unexpected global application error occurred.'}
          </p>
          <button
            onClick={this.handleReset}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white font-medium text-sm rounded-xl transition shadow-lg shadow-red-600/20 active:scale-95 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Reload Component
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

/**
 * Route-level Error Element fallback component for React Router DOM v7 createBrowserRouter routes.
 */
export const RouteErrorFallback: React.FC = () => {
  const error = useRouteError() as Error | null;
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900 text-white rounded-2xl border border-red-500/30 shadow-2xl max-w-md mx-auto my-12 text-center">
      <AlertTriangle className="w-16 h-16 text-red-400 mb-4 animate-bounce" />
      <h2 className="text-xl font-bold mb-2">Application Route Error</h2>
      <p className="text-sm text-slate-400 mb-6">
        {error?.message || 'An unexpected error occurred while rendering this page.'}
      </p>
      <div className="flex gap-3 justify-center">
        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-medium text-sm rounded-xl transition cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Reload Page
        </button>
        <button
          onClick={() => navigate('/calculator')}
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-medium text-sm rounded-xl transition cursor-pointer"
        >
          <Home className="w-4 h-4" />
          Go Home
        </button>
      </div>
    </div>
  );
};
