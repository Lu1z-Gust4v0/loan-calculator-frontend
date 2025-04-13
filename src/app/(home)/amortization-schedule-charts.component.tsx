"use client";
import {
  Installment,
  Simulation,
} from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  LabelList,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts";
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
import { formatMoney } from "./amortization-schedule.component";

type AmortizationScheduleChartsProps = {
  simulation: Simulation;
};

const chartConfig = {
  paymentAmount: {
    label: "Total Paid Amount",
    color: "var(--chart-1)",
  },
  principalDeduction: {
    label: "Principal Deduction",
    color: "var(--chart-2)",
  },
  interestAmount: {
    label: "Interest Amount",
    color: "var(--chart-3)",
  },
} satisfies ChartConfig;

const pieChartConfig = {
  principal: {
    label: "Principal",
    color: "var(--chart-1)",
  },
  interest: {
    label: "Interest",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

function transformInstallments(installments: Installment[]): Installment[] {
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

type PieChartData = {
  name: string;
  data: number;
  fill: string;
};
function convertInstallmentsToPieData(
  installments: Installment[]
): PieChartData[] {
  const principal = installments.reduce(
    (previous, current) => current.principalDeduction + previous,
    0
  );
  const interestAmount = installments.reduce(
    (previous, current) => current.interestAmount + previous,
    0
  );

  return [
    { name: "principal", data: principal, fill: "var(--chart-1)" },
    { name: "interest", data: interestAmount, fill: "var(--chart-2)" },
  ];
}

const AmortizationScheduleCharts: React.FC<AmortizationScheduleChartsProps> = ({
  simulation,
}) => {
  return (
    <section className="grid w-full space-y-2">
      <section className="grid md:grid-cols-2 w-full space-y-2 gap-2">
        <Card className="h-full">
          <CardHeader>
            <CardTitle>Paid Amount</CardTitle>
            <CardDescription>
              Showing the total amount paid over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={chartConfig}
              className="md:min-h-[300px] w-full"
            >
              <AreaChart
                accessibilityLayer
                data={transformInstallments(simulation.installments)}
              >
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="index"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                />

                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent indicator="dot" hideLabel={true} />
                  }
                />
                <Area
                  dataKey="paymentAmount"
                  type="natural"
                  fill="var(--chart-1)"
                  stroke="var(--chart-1)"
                  fillOpacity={0.5}
                  stackId="a"
                />
                <Area
                  dataKey="principalDeduction"
                  type="natural"
                  fill="var(--chart-2)"
                  stroke="var(--chart-2)"
                  fillOpacity={0.5}
                  stackId="b"
                />
                <Area
                  dataKey="interestAmount"
                  type="natural"
                  fill="var(--chart-3)"
                  stroke="var(--chart-3)"
                  fillOpacity={0.5}
                  stackId="c"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card className="flex flex-col h-full">
          <CardHeader className="justify-center">
            <CardTitle>Total Paid</CardTitle>
            <CardDescription>
              Composition of the amount paid back in the loan
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-1">
            <ChartContainer
              config={pieChartConfig}
              className="mx-auto aspect-square max-h-[300px] pb-0"
            >
              <PieChart>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent hideLabel />}
                />
                <Pie
                  data={convertInstallmentsToPieData(simulation.installments)}
                  nameKey="name"
                  dataKey="data"
                >
                  <LabelList
                    dataKey="name"
                    className="fill-background"
                    stroke="none"
                    fontSize={12}
                    formatter={(value: keyof typeof pieChartConfig) =>
                      formatMoney(
                        convertInstallmentsToPieData(
                          simulation.installments
                        ).find((entry) => entry.name === value)?.data ?? 0
                      )
                    }
                  />
                </Pie>
              </PieChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </section>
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
              <YAxis tickLine={false} axisLine={false} tickMargin={8} />
              <ChartTooltip
                content={<ChartTooltipContent hideLabel={true} />}
              />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="principalDeduction"
                fill="var(--chart-1)"
                radius={4}
              />
              <Bar dataKey="interestAmount" fill="var(--chart-2)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </section>
  );
};

export default AmortizationScheduleCharts;
