import {
  Installment,
  Simulation,
} from "@/service/simulation/responses/post-calculate-loan-amortization.response";

export function formatInstallments(simulation: Simulation): Installment[] {
  const { installments } = simulation;
  return installments.map((installment, index) => {
    const previousInstallments = installments.slice(0, index + 1);

    return {
      ...installment,
      principalBalance: Math.abs(installment.principalBalance),
      ...previousInstallments.reduce(
        (previous, current) => {
          return {
            paymentAmount: previous.paymentAmount + current.paymentAmount,
            interestAmount: previous.interestAmount + current.interestAmount,
          };
        },
        {
          paymentAmount: 0,
          interestAmount: 0,
        }
      ),
    };
  });
}
