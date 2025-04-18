"use client";

import { CardContent } from "@/components/ui/card";
import { Simulation } from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AmortizationScheduleCharts from "./_charts/amortization-schedule-charts.component";

type AmortizationScheduleProps = {
  simulation: Simulation;
};

export const formatMoney = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" });

const AmortizationSchedule: React.FC<AmortizationScheduleProps> = ({
  simulation,
}) => {
  return (
    <CardContent className="space-y-4">
      <AmortizationScheduleCharts simulation={simulation} />
      <Table>
        <TableHeader className="bg-primary">
          <TableRow className="hover:bg-primary/90">
            <TableHead className="text-primary-foreground">Index</TableHead>
            <TableHead className="text-primary-foreground">
              Payment Amount
            </TableHead>
            <TableHead className="text-primary-foreground">
              Interest Amount
            </TableHead>
            <TableHead className="text-primary-foreground">
              Principal Deduction
            </TableHead>
            <TableHead className="text-right text-primary-foreground">
              Principal Balance
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {simulation.installments.map((installment) => (
            <TableRow key={installment.index}>
              <TableCell>{installment.index}</TableCell>
              <TableCell>{formatMoney(installment.paymentAmount)}</TableCell>
              <TableCell>{formatMoney(installment.interestAmount)}</TableCell>
              <TableCell>
                {formatMoney(installment.principalDeduction)}
              </TableCell>
              <TableCell className="text-right">
                {formatMoney(Math.abs(installment.principalBalance))}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell className="font-medium" colSpan={4}>
              Total Paid
            </TableCell>
            <TableCell className="text-right">
              {formatMoney(simulation.totalPaymentAmount)}
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-medium" colSpan={4}>
              Total Interest
            </TableCell>
            <TableCell className="text-right">
              {formatMoney(simulation.totalInterestAmount)}
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </CardContent>
  );
};

export default AmortizationSchedule;
