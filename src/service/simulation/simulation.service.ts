import { PostCalculateLoanAmortizationRequest } from "./requests/post-calculate-loan-amortization.request";
import { PostCalculateLoanAmortizationResponse } from "./responses/post-calculate-loan-amortization.response";
import { simulationEndpoints } from "./simulation.endpoints";

export const simulationService = {
  calculateLoanAmortization: async (
    request: PostCalculateLoanAmortizationRequest
  ) => {
    const response = await fetch(
      simulationEndpoints.calculateLoanAmortization,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(request),
      }
    );

    if (!response.ok) throw Error("Failed to calculate loan amortization");

    return (await response.json()) as PostCalculateLoanAmortizationResponse;
  },
};
