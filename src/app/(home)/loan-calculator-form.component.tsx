"use client";
import { CardContent } from "@/components/ui/card";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { UseMutationResult } from "@tanstack/react-query";
import { termType, mapTermTypeLabel } from "@/models/simulation/term-type.type";
import { PostCalculateLoanAmortizationResponse } from "@/service/simulation/responses/post-calculate-loan-amortization.response";
import { Loader2 } from "lucide-react";
import { PostCalculateLoanAmortizationRequest } from "@/service/simulation/requests/post-calculate-loan-amortization.request";

const formSchema = z.object({
  principal: z.coerce
    .number()
    .gt(0, { message: "Principal must be greater than zero" }),
  interestRate: z.coerce
    .number()
    .gt(0, { message: "Interest must be greater than zero" }),
  term: z.coerce.number().gte(1, { message: "Term must be greater than one" }),
  termType: z.enum(termType),
});

type FormValues = z.infer<typeof formSchema>;

type LoanCalculatorFormProps = {
  submitMutation: UseMutationResult<
    PostCalculateLoanAmortizationResponse,
    Error,
    PostCalculateLoanAmortizationRequest,
    unknown
  >;
};

export function LoanCalculatorForm({
  submitMutation,
}: Readonly<LoanCalculatorFormProps>) {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      principal: 10000,
      interestRate: 6,
      term: 12,
      termType: "MONTHLY",
    },
  });

  const currentTermType = form.watch("termType");

  function onSubmit(values: FormValues) {
    submitMutation.mutate(values);
  }

  return (
    <CardContent>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <section className="grid md:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="principal"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Principal</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="$" {...field} />
                  </FormControl>
                  <FormDescription>
                    The amount borrowed in the loan
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="term"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Term</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormDescription>
                    The loan term
                    {currentTermType === "MONTHLY" ? " in months" : " in years"}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="interestRate"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>
                    Interest Rate ({mapTermTypeLabel[currentTermType]})
                  </FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="%" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="termType"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Period Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select a period type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="MONTHLY">
                        {mapTermTypeLabel["MONTHLY"]}
                      </SelectItem>
                      <SelectItem value="YEARLY">
                        {mapTermTypeLabel["YEARLY"]}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full hover:cursor-pointer"
              disabled={submitMutation.isPending}
            >
              <span>Calculate</span>
              {submitMutation.isPending && <Loader2 className="animate-spin" />}
            </Button>
          </section>
        </form>
      </Form>
    </CardContent>
  );
}
