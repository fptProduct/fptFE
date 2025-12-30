import { PlanConfig } from "./types";

export const PLAN_CONFIGS: Record<string, PlanConfig> = {
  // Monthly plans
  "basic-monthly": {
    planType: "basic",
    billingType: "monthly",
    priceId: import.meta.env.VITE_BASIC_MONTHLY as string,
    price: 8,
    displayPrice: "8",
  },
  "premium-monthly": {
    planType: "premium",
    billingType: "monthly",
    priceId: import.meta.env.VITE_PREMIUM_MONTHLY as string,
    price: 12,
    displayPrice: "12",
  },
  // Yearly plans
  "basic-yearly": {
    planType: "basic",
    billingType: "yearly",
    priceId: import.meta.env.VITE_BASIC_YEARLY as string,
    price: 6.67,
    displayPrice: "6,67",
  },
  "premium-yearly": {
    planType: "premium",
    billingType: "yearly",
    priceId: import.meta.env.VITE_PREMIUM_YEARLY as string,
    price: 10,
    displayPrice: "10",
  },
};

export const getPlanConfig = (
  planType: string,
  billingType: string,
): PlanConfig | null => {
  const key = `${planType}-${billingType}`;
  return PLAN_CONFIGS[key] || null;
};
