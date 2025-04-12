export type PostCalculateLoanAmortizationRequest = {
  principal: number;
  term: number;
  interest: number;
  termType: "MONTHLY" | "YEARLY";
};
