import React, { createContext, useContext } from 'react';
import { useCalculator } from '../hooks/useCalculator';
import { useKeypadInput } from '../hooks/useKeypadInput';
import { useCalculatorStore } from '../store/useCalculatorStore';
import { CalculatorDisplay } from './Display/CalculatorDisplay';
import { ProgrammerBaseDisplay } from './Display/ProgrammerBaseDisplay';
import { ModeSelector } from './ModeSelector/ModeSelector';
import { MemoryBar } from './MemoryControls/MemoryBar';
import { ScientificKeypad } from './Keypad/ScientificKeypad';
import { ProgrammerKeypad } from './Keypad/ProgrammerKeypad';
import { Keypad } from './Keypad/Keypad';
import { Paper, Box } from '@mui/material';

// Compound Component Context
type CalculatorContextType = ReturnType<typeof useCalculator>;
const CalculatorContext = createContext<CalculatorContextType | null>(null);

export const useCalculatorContext = () => {
  const ctx = useContext(CalculatorContext);
  if (!ctx) {
    throw new Error('Calculator subcomponents must be rendered within <CalculatorCompound>');
  }
  return ctx;
};

interface CalculatorCompoundProps {
  children?: React.ReactNode;
}

/**
 * Compound Component Implementation for Calculator.
 * Enables both compound component usage (<Calculator.Display />, <Calculator.Keypad />)
 * and self-contained container composition.
 */
export const CalculatorCompound: React.FC<CalculatorCompoundProps> & {
  Display: React.FC;
  ProgrammerBaseDisplay: React.FC;
  Keypad: React.FC;
  ScientificKeypad: React.FC;
  ProgrammerKeypad: React.FC;
  MemoryBar: React.FC;
  ModeSelector: React.FC;
} = ({ children }) => {
  const calculatorState = useCalculator();
  const programmerBase = useCalculatorStore((s) => s.programmerBase);
  const setProgrammerBase = useCalculatorStore((s) => s.setProgrammerBase);

  // Keyboard shortcut listener
  useKeypadInput({
    onDigit: calculatorState.handleDigit,
    onOperator: calculatorState.handleOperator,
    onEvaluate: calculatorState.handleEvaluate,
    onClear: calculatorState.handleClear,
    onBackspace: calculatorState.handleBackspace,
  });

  return (
    <CalculatorContext.Provider value={calculatorState}>
      <Paper elevation={4} sx={{ width: '100%', maxWidth: { xs: '100%', sm: 440 }, p: { xs: 2, sm: 3 }, borderRadius: { xs: 2, sm: 3 } }}>
        {children || (
          <>
            <CalculatorCompound.ModeSelector />
            <CalculatorCompound.Display />
            {calculatorState.mode === 'programmer' && (
              <ProgrammerBaseDisplay
                displayValue={calculatorState.display}
                activeBase={programmerBase}
                onBaseChange={setProgrammerBase}
              />
            )}
            <Box sx={{ mt: 2 }}>
              <CalculatorCompound.MemoryBar />
              {calculatorState.mode === 'scientific' && <CalculatorCompound.ScientificKeypad />}
              {calculatorState.mode === 'programmer' && (
                <CalculatorCompound.ProgrammerKeypad />
              )}
              <CalculatorCompound.Keypad />
            </Box>
          </>
        )}
      </Paper>
    </CalculatorContext.Provider>
  );
};

// Compound Subcomponents
CalculatorCompound.ModeSelector = function ModeSelectorCompound() {
  const { mode } = useCalculatorContext();
  const setMode = useCalculatorStore((s) => s.setMode);
  return <ModeSelector mode={mode} onModeChange={setMode} />;
};

CalculatorCompound.Display = function DisplayCompound() {
  const { expression, display, error, memory } = useCalculatorContext();
  return <CalculatorDisplay expression={expression} display={display} error={error} memory={memory} />;
};

CalculatorCompound.ProgrammerBaseDisplay = function ProgrammerBaseDisplayCompound() {
  const { display } = useCalculatorContext();
  const programmerBase = useCalculatorStore((s) => s.programmerBase);
  const setProgrammerBase = useCalculatorStore((s) => s.setProgrammerBase);

  return (
    <ProgrammerBaseDisplay
      displayValue={display}
      activeBase={programmerBase}
      onBaseChange={setProgrammerBase}
    />
  );
};

CalculatorCompound.MemoryBar = function MemoryBarCompound() {
  const { memory, handleMemoryStore, handleMemorySubtract, handleMemoryRecall, handleMemoryClear } =
    useCalculatorContext();
  return (
    <MemoryBar
      memory={memory}
      onMemoryStore={handleMemoryStore}
      onMemorySubtract={handleMemorySubtract}
      onMemoryRecall={handleMemoryRecall}
      onMemoryClear={handleMemoryClear}
    />
  );
};

CalculatorCompound.ScientificKeypad = function ScientificKeypadCompound() {
  const { handleUnaryFunction, handleOperator, handleDigit } = useCalculatorContext();
  return (
    <ScientificKeypad
      onUnaryFunction={handleUnaryFunction}
      onOperator={handleOperator}
      onConstant={(c) => handleDigit(c)}
    />
  );
};

CalculatorCompound.ProgrammerKeypad = function ProgrammerKeypadCompound() {
  const { handleDigit, handleOperator, handleUnaryFunction } = useCalculatorContext();
  const programmerBase = useCalculatorStore((s) => s.programmerBase);

  return (
    <ProgrammerKeypad
      activeBase={programmerBase}
      onDigit={handleDigit}
      onOperator={handleOperator}
      onUnaryFunction={handleUnaryFunction}
    />
  );
};

CalculatorCompound.Keypad = function KeypadCompound() {
  const {
    handleDigit,
    handleOperator,
    handleEvaluate,
    handleClear,
    handleBackspace,
    handleToggleSign,
  } = useCalculatorContext();
  return (
    <Keypad
      onDigit={handleDigit}
      onOperator={handleOperator}
      onEvaluate={handleEvaluate}
      onClear={handleClear}
      onBackspace={handleBackspace}
      onToggleSign={handleToggleSign}
    />
  );
};

export const CalculatorContainer = CalculatorCompound;
