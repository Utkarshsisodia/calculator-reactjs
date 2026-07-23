import React from 'react';
import { CalculatorContainer } from '@/features/calculator';

export const CalculatorPage: React.FC = () => {
  return (
    <div className="w-full flex justify-center animate-fade-in">
      <CalculatorContainer />
    </div>
  );
};
