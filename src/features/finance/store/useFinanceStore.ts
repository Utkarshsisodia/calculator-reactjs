import { create } from 'zustand';
import type { FinanceTab } from '../types';

interface FinanceState {
  activeTab: FinanceTab;

  // Indian Loan EMI Inputs
  emiPrincipal: number;
  emiRate: number;
  emiTenureYears: number;

  // Indian Mutual Fund SIP Inputs
  compoundInitial: number;
  compoundMonthly: number;
  compoundRate: number;
  compoundYears: number;

  // Indian GST Inputs
  gstAmount: number;
  gstRate: number;
  gstInclusive: boolean;

  // Restaurant Bill Splitter Inputs
  tipBill: number;
  tipPercent: number;
  tipPeople: number;

  // Actions
  setActiveTab: (tab: FinanceTab) => void;
  setEmiInputs: (principal?: number, rate?: number, tenure?: number) => void;
  setCompoundInputs: (initial?: number, monthly?: number, rate?: number, years?: number) => void;
  setGstInputs: (amount?: number, rate?: number, inclusive?: boolean) => void;
  setTipInputs: (bill?: number, percent?: number, people?: number) => void;
}

export const useFinanceStore = create<FinanceState>((set) => ({
  activeTab: 'emi',

  // Indian Loan EMI Defaults: ₹50 Lakhs Home Loan at 8.5% p.a. for 20 years
  emiPrincipal: 5000000,
  emiRate: 8.5,
  emiTenureYears: 20,

  // Indian SIP Defaults: ₹1 Lakh Initial, ₹10,000/mo SIP at 12% CAGR for 15 years
  compoundInitial: 100000,
  compoundMonthly: 10000,
  compoundRate: 12,
  compoundYears: 15,

  // Indian GST Defaults: ₹10,000 at 18% GST (Standard slab)
  gstAmount: 10000,
  gstRate: 18,
  gstInclusive: false,

  // Restaurant Bill Defaults: ₹2,500 bill, 5% tip, 4 friends
  tipBill: 2500,
  tipPercent: 5,
  tipPeople: 4,

  setActiveTab: (activeTab) => set({ activeTab }),

  setEmiInputs: (principal, rate, tenureYears) =>
    set((state) => ({
      emiPrincipal: principal !== undefined ? principal : state.emiPrincipal,
      emiRate: rate !== undefined ? rate : state.emiRate,
      emiTenureYears: tenureYears !== undefined ? tenureYears : state.emiTenureYears,
    })),

  setCompoundInputs: (initial, monthly, rate, years) =>
    set((state) => ({
      compoundInitial: initial !== undefined ? initial : state.compoundInitial,
      compoundMonthly: monthly !== undefined ? monthly : state.compoundMonthly,
      compoundRate: rate !== undefined ? rate : state.compoundRate,
      compoundYears: years !== undefined ? years : state.compoundYears,
    })),

  setGstInputs: (amount, rate, inclusive) =>
    set((state) => ({
      gstAmount: amount !== undefined ? amount : state.gstAmount,
      gstRate: rate !== undefined ? rate : state.gstRate,
      gstInclusive: inclusive !== undefined ? inclusive : state.gstInclusive,
    })),

  setTipInputs: (bill, percent, people) =>
    set((state) => ({
      tipBill: bill !== undefined ? bill : state.tipBill,
      tipPercent: percent !== undefined ? percent : state.tipPercent,
      tipPeople: people !== undefined ? people : state.tipPeople,
    })),
}));
