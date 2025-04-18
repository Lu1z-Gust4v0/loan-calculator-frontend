import { LoanType } from "@/models/simulation/loan.type";

export type PostCalculateLoanAmortizationResponse = {
  simulation: Simulation;
};

export type Simulation = {
  totalPaymentAmount: number;
  totalInterestAmount: number;
  installments: Installment[];
  params: SimulationParams;
};

export type Installment = {
  index: number;
  paymentAmount: number;
  interestAmount: number;
  principalDeduction: number;
  principalBalance: number;
};

export type SimulationParams = {
  principal: number;
  yearlyInterestRate: number;
  termInMonths: number;
  loanType: LoanType;
};
