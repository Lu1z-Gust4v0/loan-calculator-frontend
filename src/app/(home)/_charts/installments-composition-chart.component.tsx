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
import React from "react";
import {
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Bar,
  Area,
  AreaChart,
} from "recharts";
import { installmentChartFormatter } from "./chart.helper";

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

const INSTALLMENT_COUNT_THRESHOLD = 168;

type InstallmentsChartProps = {
  simulation: Simulation;
  width: number;
};

const InstallmentsBarChart: React.FC<InstallmentsChartProps> = ({
  simulation,
  width,
}) => {
  return (
    <ChartContainer config={chartConfig} className="max-h-[300px] w-full">
      <BarChart accessibilityLayer data={simulation.installments}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="index"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />
        {width >= breakPoints.MD && (
          <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        )}
        <ChartTooltip
          content={
            <ChartTooltipContent
              hideLabel={true}
              formatter={installmentChartFormatter(chartConfig)}
            />
          }
        />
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
  );
};
const InstallmentsAreaChart: React.FC<InstallmentsChartProps> = ({
  simulation,
  width,
}) => {
  return (
    <ChartContainer config={chartConfig} className="max-h-[300px] w-full">
      <AreaChart accessibilityLayer data={simulation.installments}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="index"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
        />

        {width >= breakPoints.MD && (
          <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        )}
        <ChartTooltip
          cursor={false}
          content={
            <ChartTooltipContent
              indicator="dot"
              hideLabel={true}
              formatter={installmentChartFormatter(chartConfig)}
            />
          }
        />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          dataKey="principalDeduction"
          type="natural"
          fill="var(--chart-1)"
          stroke="var(--chart-1)"
          fillOpacity={0.4}
          stackId="a"
        />
        <Area
          dataKey="interestAmount"
          type="natural"
          fill="var(--chart-2)"
          stroke="var(--chart-2)"
          fillOpacity={0.4}
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
};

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
        {simulation.installments.length <= INSTALLMENT_COUNT_THRESHOLD ? (
          <InstallmentsBarChart
            simulation={simulation}
            width={windowSize.width}
          />
        ) : (
          <InstallmentsAreaChart
            simulation={simulation}
            width={windowSize.width}
          />
        )}
      </CardContent>
    </Card>
  );
};
