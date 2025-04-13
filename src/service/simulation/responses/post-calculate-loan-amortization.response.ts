export type PostCalculateLoanAmortizationResponse = {
  simulation: Simulation;
};

type Simulation = {
  totalPaymentAmount: number;
  totalInterestAmount: number;
  installments: Installment[];
};

type Installment = {
  index: number;
  paymentAmount: number;
  interestAmount: number;
  principalDeduction: number;
  principalBalance: number;
};
