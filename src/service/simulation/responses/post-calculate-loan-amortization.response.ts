export type PostCalculateLoanAmortizationResponse = {
  simulation: Simulation;
};

export type Simulation = {
  totalPaymentAmount: number;
  totalInterestAmount: number;
  installments: Installment[];
};

export type Installment = {
  index: number;
  paymentAmount: number;
  interestAmount: number;
  principalDeduction: number;
  principalBalance: number;
};
