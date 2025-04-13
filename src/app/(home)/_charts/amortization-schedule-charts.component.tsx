import { Simulation } from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import { InstallmentsCompositionChart } from "./installments-composition-chart.component";
import PaidAmountChart from "./paid-amount-chart.component";

type AmortizationScheduleChartsProps = {
  simulation: Simulation;
};

const AmortizationScheduleCharts: React.FC<AmortizationScheduleChartsProps> = ({
  simulation,
}) => {
  return (
    <section className="grid w-full space-y-2 gap-4">
      <InstallmentsCompositionChart simulation={simulation} />
      <PaidAmountChart simulation={simulation} />
    </section>
  );
};

export default AmortizationScheduleCharts;
