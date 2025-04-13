"use client";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoanCalculatorForm } from "./loan-calculator-form.component";
import { useState } from "react";
import { Simulation } from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import AmortizationSchedule from "./amortization-schedule.component";
import { simulationService } from "@/service/simulation/simulation.service";
import { useMutation } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";

export function LoanCalculator() {
  const [simulation, setSimulation] = useState<Simulation | null>(null);

  const submitMutation = useMutation({
    mutationFn: simulationService.calculateLoanAmortization,
    onSuccess: (data) => {
      setSimulation(data.simulation);
    },
    onError: (error) => {
      console.error(error);
    },
  });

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
        <LoanCalculatorForm submitMutation={submitMutation} />
      </Card>
      {simulation && (
        <Card className="w-[calc(100%-2rem)] max-w-[48rem]">
          <CardHeader>
            <CardTitle>
              <h2 className="scroll-m-20 pb-2 text-2xl md:text-3xl font-semibold tracking-tight first:mt-0">
                Amortization Schedule
              </h2>
            </CardTitle>
          </CardHeader>
          {!submitMutation.isPending && (
            <AmortizationSchedule simulation={simulation} />
          )}
          {submitMutation.isPending && (
            <div className="flex flex-col space-y-4 px-8">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
