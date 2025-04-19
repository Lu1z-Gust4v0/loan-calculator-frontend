"use client";
import { Simulation } from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatInstallments, paidAmountChartFormatter } from "./chart.helper";
import { breakPoints, useWindowSize } from "@/hooks/use-window-size";

type PaidAmountChartProps = {
  simulation: Simulation;
};

const chartConfig = {
  principalBalance: {
    label: "Principal Balance",
    color: "var(--chart-1)",
  },
  paymentAmount: {
    label: "Total Paid",
    color: "var(--chart-2)",
  },
  interestAmount: {
    label: "Interest Paid",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

const PaidAmountChart: React.FC<PaidAmountChartProps> = ({ simulation }) => {
  const windowSize = useWindowSize();

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Paid Amount</CardTitle>
        <CardDescription>
          Showing the total amount paid over time
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="max-h-[300px] w-full">
          <AreaChart accessibilityLayer data={formatInstallments(simulation)}>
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
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  indicator="dot"
                  hideLabel={true}
                  formatter={paidAmountChartFormatter(chartConfig)}
                />
              }
            />
            <ChartLegend content={<ChartLegendContent />} />
            <Area
              dataKey="principalBalance"
              type="natural"
              fill="var(--chart-1)"
              stroke="var(--chart-1)"
              fillOpacity={0.4}
              stackId="a"
            />
            <Area
              dataKey="paymentAmount"
              type="natural"
              fill="var(--chart-2)"
              stroke="var(--chart-2)"
              fillOpacity={0.4}
              stackId="b"
            />
            <Area
              dataKey="interestAmount"
              type="natural"
              fill="var(--chart-3)"
              stroke="var(--chart-3)"
              fillOpacity={0.4}
              stackId="c"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

export default PaidAmountChart;
