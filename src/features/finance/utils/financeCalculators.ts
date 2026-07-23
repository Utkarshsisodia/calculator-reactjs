import { ValidationError } from '@/shared';
import type { EmiResult, CompoundResult, GstResult, TipResult } from '../types';

/**
 * Formats a number into Indian Rupee format using en-IN locale (e.g. ₹50,00,000).
 */
export const formatIndianCurrency = (amount: number, maxFractionDigits = 0): string => {
  if (isNaN(amount) || !isFinite(amount)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: maxFractionDigits,
  }).format(amount);
};

/**
 * Converts a large INR amount into human-readable Lakhs / Crores string (e.g. ₹50 Lakhs, ₹1.5 Cr).
 */
export const formatIndianWords = (amount: number): string => {
  if (isNaN(amount) || amount <= 0) return '₹0';

  if (amount >= 10000000) {
    const cr = (amount / 10000000).toFixed(2);
    return `₹${cr.replace(/\.00$/, '')} Cr`;
  }
  if (amount >= 100000) {
    const lakh = (amount / 100000).toFixed(2);
    return `₹${lakh.replace(/\.00$/, '')} Lakhs`;
  }
  if (amount >= 1000) {
    const k = (amount / 1000).toFixed(1);
    return `₹${k.replace(/\.0$/, '')} K`;
  }

  return formatIndianCurrency(amount, 0);
};

/**
 * Calculates Loan Equated Monthly Installment (EMI).
 */
export const calculateLoanEmi = (
  principal: number,
  annualInterestRate: number,
  tenureYears: number
): EmiResult => {
  if (principal <= 0) throw new ValidationError('Principal loan amount must be positive');
  if (annualInterestRate < 0) throw new ValidationError('Interest rate cannot be negative');
  if (tenureYears <= 0) throw new ValidationError('Tenure must be greater than 0 years');

  const monthlyRate = annualInterestRate / 12 / 100;
  const totalMonths = tenureYears * 12;

  let monthlyEmi = 0;
  if (monthlyRate === 0) {
    monthlyEmi = principal / totalMonths;
  } else {
    const compoundFactor = Math.pow(1 + monthlyRate, totalMonths);
    monthlyEmi = (principal * monthlyRate * compoundFactor) / (compoundFactor - 1);
  }

  const totalPayment = monthlyEmi * totalMonths;
  const totalInterest = Math.max(0, totalPayment - principal);

  const principalPct = Math.round((principal / totalPayment) * 100);
  const interestPct = 100 - principalPct;

  return {
    monthlyEmi,
    totalPrincipal: principal,
    totalInterest,
    totalPayment,
    formattedMonthlyEmi: formatIndianCurrency(monthlyEmi, 0),
    formattedTotalPrincipal: formatIndianCurrency(principal, 0),
    formattedTotalInterest: formatIndianCurrency(totalInterest, 0),
    formattedTotalPayment: formatIndianCurrency(totalPayment, 0),
    indianWordsEmi: formatIndianWords(monthlyEmi),
    indianWordsTotalPayment: formatIndianWords(totalPayment),
    principalPercentage: principalPct,
    interestPercentage: interestPct,
  };
};

/**
 * Calculates Compound Interest & Monthly SIP Growth for Indian Investors.
 */
export const calculateCompoundGrowth = (
  initialDeposit: number,
  monthlyContribution: number,
  expectedReturnRate: number,
  timePeriodYears: number
): CompoundResult => {
  if (initialDeposit < 0 || monthlyContribution < 0) {
    throw new ValidationError('Investment amounts cannot be negative');
  }
  if (expectedReturnRate < 0) throw new ValidationError('Expected return rate cannot be negative');
  if (timePeriodYears <= 0) throw new ValidationError('Time period must be greater than 0 years');

  const monthlyRate = expectedReturnRate / 12 / 100;
  const totalMonths = timePeriodYears * 12;

  // Lumpsum Growth
  const initialGrowth = initialDeposit * Math.pow(1 + monthlyRate, totalMonths);

  // SIP Growth
  let sipGrowth = 0;
  if (monthlyRate === 0) {
    sipGrowth = monthlyContribution * totalMonths;
  } else {
    sipGrowth =
      monthlyContribution *
      ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) *
      (1 + monthlyRate);
  }

  const totalValue = initialGrowth + sipGrowth;
  const investedAmount = initialDeposit + monthlyContribution * totalMonths;
  const estimatedReturns = Math.max(0, totalValue - investedAmount);

  const investedPct = Math.min(100, Math.round((investedAmount / totalValue) * 100)) || 0;
  const returnsPct = 100 - investedPct;

  return {
    investedAmount,
    estimatedReturns,
    totalValue,
    formattedInvestedAmount: formatIndianCurrency(investedAmount, 0),
    formattedEstimatedReturns: formatIndianCurrency(estimatedReturns, 0),
    formattedTotalValue: formatIndianCurrency(totalValue, 0),
    indianWordsTotalValue: formatIndianWords(totalValue),
    investedPercentage: investedPct,
    returnsPercentage: returnsPct,
  };
};

/**
 * Calculates Indian Goods & Services Tax (GST).
 */
export const calculateGst = (
  amount: number,
  gstRate: number,
  isInclusive = false
): GstResult => {
  if (amount <= 0) throw new ValidationError('Base amount must be greater than zero');
  if (gstRate < 0) throw new ValidationError('GST rate cannot be negative');

  let netAmount = amount;
  let gstAmount = 0;
  let grossAmount = amount;

  if (isInclusive) {
    grossAmount = amount;
    netAmount = amount / (1 + gstRate / 100);
    gstAmount = grossAmount - netAmount;
  } else {
    netAmount = amount;
    gstAmount = (amount * gstRate) / 100;
    grossAmount = amount + gstAmount;
  }

  const cgstAmount = gstAmount / 2;
  const sgstAmount = gstAmount / 2;

  return {
    netAmount,
    gstAmount,
    cgstAmount,
    sgstAmount,
    grossAmount,
    formattedNetAmount: formatIndianCurrency(netAmount, 2),
    formattedGstAmount: formatIndianCurrency(gstAmount, 2),
    formattedCgstAmount: formatIndianCurrency(cgstAmount, 2),
    formattedSgstAmount: formatIndianCurrency(sgstAmount, 2),
    formattedGrossAmount: formatIndianCurrency(grossAmount, 2),
  };
};

/**
 * Calculates Restaurant Tip & Bill Allocation Per Person in INR.
 */
export const calculateTipSplit = (
  billAmount: number,
  tipPercentage: number,
  numberOfPeople: number
): TipResult => {
  if (billAmount < 0) throw new ValidationError('Bill amount cannot be negative');
  if (tipPercentage < 0) throw new ValidationError('Tip percentage cannot be negative');
  if (numberOfPeople <= 0) throw new ValidationError('Number of people must be at least 1');

  const tipAmount = (billAmount * tipPercentage) / 100;
  const totalAmount = billAmount + tipAmount;
  const perPersonAmount = totalAmount / numberOfPeople;
  const tipPerPerson = tipAmount / numberOfPeople;

  return {
    tipAmount,
    totalAmount,
    perPersonAmount,
    tipPerPerson,
    formattedTipAmount: formatIndianCurrency(tipAmount, 0),
    formattedTotalAmount: formatIndianCurrency(totalAmount, 0),
    formattedPerPersonAmount: formatIndianCurrency(perPersonAmount, 0),
    formattedTipPerPerson: formatIndianCurrency(tipPerPerson, 0),
  };
};
