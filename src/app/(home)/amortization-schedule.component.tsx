"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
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

type AmortizationScheduleProps = {
  simulation: Simulation;
};

const formatMoney = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD" });

const AmortizationSchedule: React.FC<AmortizationScheduleProps> = ({
  simulation,
}) => {
  return (
    <Card className="w-[calc(100%-2rem)] max-w-[48rem]">
      <CardHeader>
        <CardTitle>
          <h2 className="scroll-m-20 pb-2 text-2xl md:text-3xl font-semibold tracking-tight first:mt-0">
            Amortization Schedule
          </h2>
        </CardTitle>
      </CardHeader>
      <CardContent>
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
                  {formatMoney(installment.principalBalance)}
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
    </Card>
  );
};

export default AmortizationSchedule;
