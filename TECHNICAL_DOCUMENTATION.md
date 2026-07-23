# OmniCalc Studio - Master Technical Architecture & Codebase Documentation

This document provides extensive technical documentation for **OmniCalc Studio**, detailing its architecture, directory structure, design patterns, data flows, state hierarchy, error handling, and performance optimizations.

---

## 1. 🏗️ High-Level Architecture & Tech Stack

OmniCalc Studio is engineered using modern React 19 standards, TypeScript strict typing, and clean architecture principles.

### Tech Stack
- **UI Framework & Design System**: React 19, Material UI (`@mui/material`), `@emotion/react`, `@emotion/styled`.
- **Client State Management**: Zustand (`useCalculatorStore`, `useSettingsStore`).
- **Server State & Data Fetching**: TanStack Query v5 (`@tanstack/react-query`).
- **Routing & Navigation**: React Router DOM v7 (`createBrowserRouter`, `RootLayout`, `<Outlet />`).
- **Build Tool & Bundler**: Vite (Rolldown engine), TypeScript `6.0`.

---

## 2. 📁 Directory & Folder Structure

The project follows a **Feature-First Architecture** combined with a shared cross-cutting layer and application route shell.

```
src/
├── app/                        # Application Root & Infrastructure Layer
│   ├── layouts/
│   │   ├── RootLayout.tsx      # Application layout shell (AppBar, Navigation, Outlet, Toasts)
│   │   └── index.ts            # Public barrel exporter
│   ├── providers/
│   │   ├── AppProviders.tsx    # Master provider wrapper (ErrorBoundary, QueryProvider, MuiThemeProvider)
│   │   ├── MuiThemeProvider.tsx# Material UI ThemeProvider & CssBaseline (Dark/Light mode switch)
│   │   └── QueryProvider.tsx   # TanStack QueryClientProvider and ReactQueryDevtools
│   ├── routes/
│   │   └── router.tsx          # Central createBrowserRouter definition with React.lazy code splitting
│   ├── App.tsx                 # App mount entry point
│   └── main.tsx                # StrictMode entry
│
├── features/                   # Encapsulated Feature Domains (Co-located)
│   ├── calculator/             # Core Calculator Feature Domain
│   │   ├── api/                # Feature network endpoints & mutation hooks
│   │   │   ├── calculatorApi.ts
│   │   │   └── useCalculateMutation.ts
│   │   ├── components/         # Presentational & Compound subcomponents
│   │   │   ├── Display/CalculatorDisplay.tsx
│   │   │   ├── Keypad/Keypad.tsx
│   │   │   ├── Keypad/KeypadButton.tsx
│   │   │   ├── Keypad/ScientificKeypad.tsx
│   │   │   ├── MemoryControls/MemoryBar.tsx
│   │   │   ├── ModeSelector/ModeSelector.tsx
│   │   │   └── CalculatorContainer.tsx # Compound Component implementation
│   │   ├── hooks/              # Co-located business logic hooks
│   │   │   ├── useCalculator.ts
│   │   │   └── useKeypadInput.ts
│   │   ├── store/              # Zustand client store for active calculator display
│   │   │   └── useCalculatorStore.ts
│   │   ├── types/              # Co-located domain TypeScript interfaces
│   │   │   └── index.ts
│   │   ├── utils/              # Evaluator engine & Operation strategies (OCP)
│   │   │   ├── evaluator.ts
│   │   │   └── operations.ts
│   │   └── index.ts            # Feature Public API Barrel Exporter
│   │
│   ├── history/                # Calculation History Feature Domain
│   │   ├── api/                # History API service & TanStack Query hooks
│   │   │   ├── historyApi.ts
│   │   │   ├── useHistoryQuery.ts
│   │   │   └── useClearHistoryMutation.ts
│   │   ├── components/
│   │   │   ├── HistoryDrawer.tsx
│   │   │   ├── HistoryItem.tsx
│   │   │   └── HistoryList.tsx
│   │   ├── types/
│   │   │   └── index.ts
│   │   └── index.ts            # Public API Barrel Exporter
│   │
│   └── settings/               # Settings & Preferences Domain
│       ├── components/
│       │   └── SettingsModal.tsx
│       ├── store/
│       │   └── useSettingsStore.ts
│       └── index.ts            # Public API Barrel Exporter
│
├── pages/                      # Route Page Views (Lazy Loaded Chunks)
│   ├── calculator/CalculatorPage.tsx
│   ├── history/HistoryPage.tsx
│   ├── settings/SettingsPage.tsx
│   ├── not-found/NotFoundPage.tsx
│   └── index.ts
│
├── shared/                     # Cross-Cutting Shared Utilities & Primitives
│   ├── api/
│   │   ├── apiClient.ts        # Central REST fetch client simulation
│   │   └── errors.ts           # Custom ApiError & ValidationError definitions
│   ├── components/
│   │   ├── Button/Button.tsx   # Material UI Button wrapper
│   │   ├── ErrorBoundary/ErrorBoundary.tsx
│   │   ├── Loading/PageLoading.tsx # Suspense route loading spinner
│   │   └── Toast/ToastContainer.tsx # Material UI Snackbar & Alert container
│   ├── hooks/
│   │   └── useToast.ts         # Global notification hook
│   ├── types/
│   └── index.ts                # Shared Public API Barrel Exporter
│
└── index.css                   # Global baseline styles
```

---

## 3. 🎯 Deep Dive into Applied Design Patterns & Principles

### 1. Feature-Based Folder Structure & Co-location
- **Implementation**: Code belongs to its specific feature folder (`src/features/<feature>/`).
- **Benefit**: High cohesion and low coupling. Adding or modifying a feature touches only files in its directory.

### 2. Compound Components Pattern
- **Implementation**: `CalculatorCompound` in [CalculatorContainer.tsx](file:///e:/Utkarsh_Projects/calculator-reactjs/src/features/calculator/components/CalculatorContainer.tsx) exposes subcomponents sharing context:
```tsx
<CalculatorCompound>
  <CalculatorCompound.ModeSelector />
  <CalculatorCompound.Display />
  <CalculatorCompound.MemoryBar />
  <CalculatorCompound.ScientificKeypad />
  <CalculatorCompound.Keypad />
</CalculatorCompound>
```
- **Benefit**: Flexible UI assembly while sharing business logic implicitly via React Context.

### 3. Open-Closed Principle (OCP)
- **Implementation**: Mathematical functions are defined as an extensible strategy registry in [operations.ts](file:///e:/Utkarsh_Projects/calculator-reactjs/src/features/calculator/utils/operations.ts):
```ts
export const OPERATION_REGISTRY: Record<string, OperationStrategy> = {
  sin: { symbol: 'sin', type: 'function', execute: (x) => Math.sin((x * Math.PI) / 180) },
  sqrt: { symbol: '√', type: 'function', execute: (x) => Math.sqrt(x) },
  factorial: { symbol: 'n!', type: 'function', execute: (x) => /* factorial */ },
  // Adding new operations requires zero changes to evaluator parser or UI component loops
};
```

### 4. Separation of Concerns (SoC) & Single Responsibility (SRP)
- **UI Components**: Presentational only (Material UI rendering).
- **Custom Hooks** (`useCalculator`): Orchestrates state updates and keypad interactions.
- **Utils** (`evaluator.ts`): Pure, side-effect-free arithmetic parsing.
- **API Services** (`historyApi.ts`): Network interaction and persistence.

### 5. Client vs Server State Split
- **Zustand (`useCalculatorStore`, `useSettingsStore`)**: Manages synchronous client UI state (current display input, active mode, decimal precision, theme mode).
- **TanStack Query (`useHistoryQuery`, `useCalculateMutation`)**: Manages asynchronous server data (persisted calculation records, API mutations, query invalidation).

### 6. Centralized API Layer & Mock Persistence
- **`apiClient.ts`**: Centralized HTTP request layer with simulated delay and standardized status error parsing.
- **`historyApi.ts`**: Maintains in-memory mock database persistence (`mockHistoryDatabase`) supporting GET, POST, and DELETE operations.

### 7. Structured 3-Tier Error Handling Architecture
The codebase enforces a formal 3-tier error classification defined in [errors.ts](file:///e:/Utkarsh_Projects/calculator-reactjs/src/shared/api/errors.ts):
- **Tier 1: Base Application Error (`AppError`)**: Master base class extending JavaScript `Error` with `code`, `timestamp`, and `isOperational`.
- **Tier 2A: Global Crash Error (`GlobalError`)**: Uncaught component crash errors trapped by [<ErrorBoundary>](file:///e:/Utkarsh_Projects/calculator-reactjs/src/shared/components/ErrorBoundary/ErrorBoundary.tsx) rendering a fallback UI.
- **Tier 2B: API Network Error (`ApiError`)**: Extends `AppError` with HTTP `statusCode` and error codes. Caught in TanStack Query callbacks and surfaced via Material UI `Snackbar` toasts.
- **Tier 3: Local Feature Error (`LocalError` / `ValidationError`)**: Extends `LocalError` for domain math & user validation errors ("Cannot divide by zero", "Syntax Error") rendered safely inside feature component state without interrupting application runtime.


### 8. Anti-Deep Imports Pattern
- All modules export public members via barrel files (`index.ts`).
- Configured path aliases (`@/*` -> `./src/*`) in `tsconfig.app.json` and `vite.config.ts`:
```ts
import { CalculatorContainer } from '@/features/calculator';
import { RootLayout } from '@/app/layouts';
import { Button } from '@/shared';
```

### 9. Route-Level Code Splitting & Suspense
- Routes in `router.tsx` dynamically loaded via `React.lazy()`:
```ts
const HistoryPage = lazy(() => import('@/pages').then((m) => ({ default: m.HistoryPage })));
```
- Wrapped in `<Suspense fallback={<PageLoading />}>` to eliminate initial bundle bloat.

---

## 4. 🔄 End-to-End Execution Data Flow

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Keypad as Keypad Component
    participant Hook as useCalculator Hook
    participant Evaluator as evaluator.ts Engine
    participant Store as Zustand Store
    participant Mutation as useCalculateMutation (TanStack)
    participant API as historyApi Service
    participant Query as useHistoryQuery (TanStack)
    participant HistoryUI as History Drawer / Page

    User->>Keypad: Clicks "=" or presses Enter key
    Keypad->>Hook: Invokes handleEvaluate()
    Hook->>Evaluator: safeEvaluateExpression("15 + 25")
    Evaluator-->>Hook: Returns 40
    Hook->>Store: setDisplay("40"), setExpression("")
    Hook->>Mutation: mutate({ expression: "15 + 25", result: "40", mode: "standard" })
    Mutation->>API: saveCalculation(payload)
    API-->>Mutation: Persists to mockHistoryDatabase & returns CalculationRecord
    Mutation->>Query: invalidateQueries({ queryKey: ["history"] })
    Query->>API: Refetches getHistory()
    API-->>Query: Returns updated CalculationRecord[]
    Query-->>HistoryUI: Reactive UI re-render with new log entry
```

---

## 5. 🧪 Verification & Build Metrics

- **TypeScript Compilation (`tsc -b`)**: **0 Errors**.
- **Bundle Production Output (`vite build`)**:
  - `dist/assets/pages-*.js`: `173.91 kB`
  - `dist/assets/index-*.js`: `208.67 kB`
  - `dist/assets/settings-*.js`: `266.13 kB`
  - **Zero bundle size warnings**.
