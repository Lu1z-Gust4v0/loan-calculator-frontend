"use client";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoanCalculatorForm } from "./loan-calculator-form.component";
import { useCallback, useState } from "react";
import { Simulation } from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import AmortizationSchedule from "./amortization-schedule.component";

export function LoanCalculator() {
  const [simulation, setSimulation] = useState<Simulation | null>(null);

  const onSimulation = useCallback((simulation: Simulation) => {
    setSimulation(simulation);
  }, []);

  return (
    <div className="flex flex-col items-center justify-start min-h-screen py-8 gap-4">
      <Card className="w-[calc(100%-2rem)] max-w-[48rem]">
        <CardHeader>
          <CardTitle>
            <h2 className="scroll-m-20 pb-2 text-2xl md:text-3xl font-semibold tracking-tight first:mt-0">
              Loan Calculator System
            </h2>
          </CardTitle>
          <CardDescription>Amortization Schedule for your loan</CardDescription>
        </CardHeader>
        <LoanCalculatorForm onSimulation={onSimulation} />
      </Card>
      {simulation && <AmortizationSchedule simulation={simulation} />}
    </div>
  );
}
