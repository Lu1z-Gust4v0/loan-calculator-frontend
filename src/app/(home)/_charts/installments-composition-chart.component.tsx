"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  ChartConfig,
} from "@/components/ui/chart";
import { breakPoints, useWindowSize } from "@/hooks/use-window-size";
import { Simulation } from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import { BarChart, CartesianGrid, XAxis, YAxis, Bar } from "recharts";

type InstallmentsCompositionChartProps = {
  simulation: Simulation;
};

const chartConfig = {
  principalDeduction: {
    label: "Principal Deduction",
    color: "var(--chart-1)",
  },
  interestAmount: {
    label: "Interest Amount",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export const InstallmentsCompositionChart: React.FC<
  InstallmentsCompositionChartProps
> = ({ simulation }) => {
  const windowSize = useWindowSize();

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Installment Composition</CardTitle>
        <CardDescription>Installment composition over time</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-[300px] w-full">
          <BarChart accessibilityLayer data={simulation.installments}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="index"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            {windowSize.width >= breakPoints.MD && (
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
            )}
            <ChartTooltip content={<ChartTooltipContent hideLabel={true} />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar
              dataKey="principalDeduction"
              fill="var(--chart-1)"
              stackId="a"
              radius={[0, 0, 2, 2]}
            />
            <Bar
              dataKey="interestAmount"
              fill="var(--chart-2)"
              radius={[2, 2, 0, 0]}
              stackId="a"
            />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};
