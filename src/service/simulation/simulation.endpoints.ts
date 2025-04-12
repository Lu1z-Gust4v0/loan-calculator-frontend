const SIMULATION_API_URL = process.env.NEXT_PUBLIC_SIMULATION_API_URL;

export const simulationEndpoints = {
  calculateLoanAmortization: `${SIMULATION_API_URL}/v1/simulate`,
};
