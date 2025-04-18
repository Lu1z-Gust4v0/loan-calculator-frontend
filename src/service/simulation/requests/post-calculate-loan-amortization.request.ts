import { LoanType } from "@/models/simulation/loan.type";

export type PostCalculateLoanAmortizationRequest = {
  principal: number;
  termInMonths: number;
  yearlyInterestRate: number;
  loanType: LoanType;
};
