export const loanTypeList = ["PRICE", "SAC"] as const;
export type LoanType = (typeof loanTypeList)[number];

export const mapLoanTypeLabel = {
  PRICE: "Fixed Installment",
  SAC: "Fixed Amortization",
};
