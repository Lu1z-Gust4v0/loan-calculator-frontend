import {
  Installment,
  Simulation,
} from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import { formatMoney } from "../amortization-schedule.component";
import { ChartConfig } from "@/components/ui/chart";
import {
  ValueType,
  NameType,
  Payload,
} from "recharts/types/component/DefaultTooltipContent";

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

export const paidAmountChartFormatter = (chartConfig: ChartConfig) =>
  function ToolTipFormatter(value: ValueType, name: NameType) {
    const itemConfig = chartConfig[name as keyof typeof chartConfig];

    return (
      <div className="flex min-w-[200px] items-center text-xs text-muted-foreground">
        <div
          className="h-2.5 w-2.5 shrink-0 mr-1 rounded-[2px] bg-[var(--color-bg)]"
          style={
            {
              "--color-bg": `${itemConfig?.color}`,
            } as React.CSSProperties
          }
        />
        <div className="mr-auto">{itemConfig?.label || name}</div>
        <div className="ml-auto flex items-baseline gap-0.5 font-mono font-medium tabular-nums text-foreground">
          {formatMoney(value as number)}
        </div>
      </div>
    );
  };

export const installmentChartFormatter = (chartConfig: ChartConfig) =>
  function ToolTipFormatter(
    value: ValueType,
    name: NameType,
    item: Payload<ValueType, NameType>,
    index: number
  ) {
    const itemConfig = chartConfig[name as keyof typeof chartConfig];

    return (
      <div className="min-w-[200px]">
        <div className="flex items-center text-xs text-muted-foreground">
          <div
            className="h-2.5 w-2.5 shrink-0 mr-1 rounded-[2px] bg-[var(--color-bg)]"
            style={
              {
                "--color-bg": `${itemConfig?.color}`,
              } as React.CSSProperties
            }
          />
          {itemConfig?.label || name}
          <div className="ml-auto flex items-baseline gap-0.5 font-mono font-medium tabular-nums text-foreground">
            {formatMoney(value as number)}
          </div>
        </div>
        {index === 1 && (
          <div className="mt-0.5 flex basis-full items-center border-t pt-1.5 text-xs font-medium text-foreground">
            Total
            <div className="ml-auto flex items-baseline gap-0.5 font-mono font-medium tabular-nums text-foreground">
              {formatMoney(
                item.payload.principalDeduction + item.payload.interestAmount
              )}
            </div>
          </div>
        )}
      </div>
    );
  };
