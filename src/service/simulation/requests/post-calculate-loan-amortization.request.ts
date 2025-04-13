import { TermType } from "@/models/simulation/term-type.type";

export type PostCalculateLoanAmortizationRequest = {
  principal: number;
  term: number;
  interestRate: number;
  termType: TermType;
};
