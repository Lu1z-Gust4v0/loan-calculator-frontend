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

const periodType = ["MONTHLY", "YEARLY"] as const;
type PeriodType = (typeof periodType)[number];

const mapPeriodTypeLabel: Record<PeriodType, string> = {
  MONTHLY: "Monthly",
  YEARLY: "Yearly",
};

const formSchema = z.object({
  principal: z.coerce
    .number()
    .gt(0, { message: "Principal must be greater than zero" }),
  interest: z.coerce
    .number()
    .gt(0, { message: "Interest must be greater than zero" }),
  timePeriod: z.coerce
    .number()
    .gte(1, { message: "time period must be greater than one" }),
  periodType: z.enum(periodType),
});

type FormValues = z.infer<typeof formSchema>;

export function LoanCalculatorForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      principal: 10000,
      interest: 6,
      timePeriod: 12,
      periodType: "MONTHLY",
    },
  });

  const currentPeriodType = form.watch("periodType");

  function onSubmit(values: FormValues) {
    console.log(values);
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
              name="timePeriod"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>Time Period</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormDescription>
                    The time period of the loan
                    {currentPeriodType === "MONTHLY"
                      ? " in months"
                      : " in years"}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="interest"
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormLabel>
                    Interest Rate ({mapPeriodTypeLabel[currentPeriodType]})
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
              name="periodType"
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
                        {mapPeriodTypeLabel["MONTHLY"]}
                      </SelectItem>
                      <SelectItem value="YEARLY">
                        {mapPeriodTypeLabel["YEARLY"]}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full">
              Calculate
            </Button>
          </section>
        </form>
      </Form>
    </CardContent>
  );
}
