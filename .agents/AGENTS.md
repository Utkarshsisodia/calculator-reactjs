# Workspace Coding Standards & Architectural Guidelines for OmniCalc Studio

To maintain 100% consistency, accuracy, and performance in all future modifications and additions to this codebase, strictly follow these rules:

## 1. Directory Structure & Feature-First Encapsulation
- **`src/app/`**: Infrastructure, routing (`router.tsx`), layout shell (`RootLayout.tsx`), and top-level providers (`AppProviders.tsx`, `MuiThemeProvider.tsx`, `QueryProvider.tsx`).
- **`src/features/<feature_name>/`**: Encapsulating self-contained domains (`calculator`, `converter`, `graphing`, `history`, `settings`).
  - Co-locate domain files into: `api/`, `components/`, `hooks/`, `store/`, `types/`, `utils/`.
  - Every feature MUST have an `index.ts` barrel file exposing ONLY its public API.
- **`src/pages/`**: Route view components wrapped in dynamic React lazy loads.
- **`src/shared/`**: Reusable primitives, API client, generic hooks, types, error definitions, and UI components (`Button`, `ToastContainer`, `ErrorBoundary`, `PageLoading`).

## 2. Anti-Deep Import & Path Alias Rule
- **Path Aliases**: Always use `@/*` for imports mapping to `./src/*`.
- **Public Barrels**: Do NOT deep-import from internal feature files of other domains (e.g. avoid `import { ... } from '@/features/calculator/components/Display/CalculatorDisplay'`). Always import from feature barrels: `import { CalculatorContainer } from '@/features/calculator'`.

## 3. Component Architecture & Design System
- **Framework & Styling**: React 19, Material UI (`@mui/material`), `@emotion/react`, `@emotion/styled`, Tailwind CSS v4.
- **Compound Components Pattern**: Complex feature UIs (like Calculator) use compound component composition (`<CalculatorCompound>`, `<CalculatorCompound.Display />`, `<CalculatorCompound.Keypad />`). Context is passed implicitly via React Context (`useCalculatorContext`).
- **Separation of Concerns (SoC)**:
  - Presentational UI components do NOT execute inline complex math or network logic.
  - Business logic is encapsulated in feature custom hooks (e.g. `useCalculator`, `useKeypadInput`).

## 4. State Management Strategy
- **Client UI State (Zustand)**: Use Zustand stores (`useCalculatorStore`, `useConverterStore`, `useGraphingStore`, `useSettingsStore`) for synchronous client state (e.g., current display buffer, active calculator mode, decimal precision, UI theme).
- **Server / Async State (TanStack Query v5)**: Use TanStack Query hooks (`useHistoryQuery`, `useCalculateMutation`, `useCurrencyQuery`) for async operations, cache management, and server mutation refetches.

## 5. Math Evaluation & Extensibility (Open-Closed Principle)
- **Math Evaluator**: Pure function evaluation in `src/features/calculator/utils/evaluator.ts`.
- **Strategy Registry**: Operations are registered in `src/features/calculator/utils/operations.ts` (`OPERATION_REGISTRY`). When adding new mathematical functions (unary or binary), add them to `OPERATION_REGISTRY` without modifying the core parsing loop.
- **Precision Floating Point**: Always use `formatNumber(value, maxPrecision)` to clean floating point artifacts (e.g., `0.1 + 0.2`).
- **Trigonometric Functions**: Angles in `sin`, `cos`, `tan` are degree-based by default.

## 6. Mandatory 3-Tier Error Handling Pattern
All errors in the codebase must extend `AppError` ([src/shared/api/errors.ts](file:///e:/Utkarsh_Projects/calculator-reactjs/src/shared/api/errors.ts)) and follow this strict 3-tier hierarchy:

1. **Tier 1: Base Application Error (`AppError`)**:
   - Master base error class extending native `Error` (`name`, `message`, `code`, `timestamp`, `isOperational`).
2. **Tier 2: Global & Network Errors (`GlobalError` & `ApiError`)**:
   - **`GlobalError`**: Represents catastrophic runtime or unhandled component crashes trapped globally by `<ErrorBoundary>`.
   - **`ApiError`**: Extends `AppError` with `statusCode` (e.g. 500, 404, 503) for server/network communication failures, handled via TanStack Query and `<ToastContainer>` snackbars.
3. **Tier 3: Local Feature Validation Errors (`LocalError` & `ValidationError`)**:
   - **`LocalError` / `ValidationError`**: Feature domain validation errors ("Cannot divide by zero", "Syntax Error", "Invalid input formula") displayed safely on the local component UI without throwing app crashes or triggering global toast notifications.

## 7. Typing Strictness
- Full TypeScript strict mode compliance. Zero `any` usage allowed.
- Public interfaces and types must be exported in `types/index.ts`.
