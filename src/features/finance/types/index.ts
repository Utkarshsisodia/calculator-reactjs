export type FinanceTab = 'emi' | 'compound' | 'gst' | 'tip';

export interface EmiResult {
  monthlyEmi: number;
  totalPrincipal: number;
  totalInterest: number;
  totalPayment: number;
  formattedMonthlyEmi: string;
  formattedTotalPrincipal: string;
  formattedTotalInterest: string;
  formattedTotalPayment: string;
  indianWordsEmi: string;
  indianWordsTotalPayment: string;
  principalPercentage: number;
  interestPercentage: number;
}

export interface CompoundResult {
  investedAmount: number;
  estimatedReturns: number;
  totalValue: number;
  formattedInvestedAmount: string;
  formattedEstimatedReturns: string;
  formattedTotalValue: string;
  indianWordsTotalValue: string;
  investedPercentage: number;
  returnsPercentage: number;
}

export interface GstResult {
  netAmount: number;
  gstAmount: number;
  cgstAmount: number;
  sgstAmount: number;
  grossAmount: number;
  formattedNetAmount: string;
  formattedGstAmount: string;
  formattedCgstAmount: string;
  formattedSgstAmount: string;
  formattedGrossAmount: string;
}

export interface TipResult {
  tipAmount: number;
  totalAmount: number;
  perPersonAmount: number;
  tipPerPerson: number;
  formattedTipAmount: string;
  formattedTotalAmount: string;
  formattedPerPersonAmount: string;
  formattedTipPerPerson: string;
}
