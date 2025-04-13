export const termType = ["MONTHLY", "YEARLY"] as const;
export type TermType = (typeof termType)[number];

export const mapTermTypeLabel: Record<TermType, string> = {
  MONTHLY: "Monthly",
  YEARLY: "Yearly",
};
