import { PlanConfig } from "./types";

export const PLAN_CONFIGS: Record<string, PlanConfig> = {
  // Monthly plans
  "basic-monthly": {
    planType: "basic",
    billingType: "monthly",
    priceId: import.meta.env.VITE_BASIC_MONTHLY as string,
    price: 4.95,
    displayPrice: "4,95",
  },
  "premium-monthly": {
    planType: "premium",
    billingType: "monthly",
    priceId: import.meta.env.VITE_PREMIUM_MONTHLY as string,
    price: 8.95,
    displayPrice: "8,95",
  },
  // Yearly plans
  "basic-yearly": {
    planType: "basic",
    billingType: "yearly",
    priceId: import.meta.env.VITE_BASIC_YEARLY as string,
    price: 4.13,
    displayPrice: "4,13",
  },
  "premium-yearly": {
    planType: "premium",
    billingType: "yearly",
    priceId: import.meta.env.VITE_PREMIUM_YEARLY as string,
    price: 7.46,
    displayPrice: "7,46",
  },
};

export const getPlanConfig = (
  planType: string,
  billingType: string,
): PlanConfig | null => {
  const key = `${planType}-${billingType}`;
  return PLAN_CONFIGS[key] || null;
};
