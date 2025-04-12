import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoanCalculatorForm } from "./loan-calculator-form.component";

export function Home() {
  return (
    <div className="flex flex-col items-center justify-start min-h-screen py-8">
      <Card className="w-[calc(100%-2rem)] max-w-[48rem]">
        <CardHeader>
          <CardTitle>
            <h2 className="scroll-m-20 pb-2 text-2xl md:text-3xl font-semibold tracking-tight first:mt-0">
              Loan Calculator System
            </h2>
          </CardTitle>
          <CardDescription>Amortization Schedule for your loan</CardDescription>
        </CardHeader>
        <LoanCalculatorForm />
      </Card>
    </div>
  );
}
