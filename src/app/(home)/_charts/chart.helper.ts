import { Installment } from "@/service/simulation/responses/post-calculate-loan-amortization.response";

export function formatInstallments(installments: Installment[]): Installment[] {
  return installments.map((installment, index) => {
    const previousInstallments = installments.slice(0, index + 1);

    return {
      ...installment,
      ...previousInstallments.reduce(
        (previous, current) => {
          return {
            paymentAmount: previous.paymentAmount + current.paymentAmount,
            interestAmount: previous.interestAmount + current.interestAmount,
            principalDeduction:
              previous.principalDeduction + current.principalDeduction,
          };
        },
        {
          paymentAmount: 0,
          interestAmount: 0,
          principalDeduction: 0,
        }
      ),
    };
  });
}
