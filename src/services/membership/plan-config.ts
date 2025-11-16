import { PlanConfig } from "./types";

export const PLAN_CONFIGS: Record<string, PlanConfig> = {
  // Monthly plans
  "basic-monthly": {
    planType: "basic",
    billingType: "monthly",
    priceId: import.meta.env.VITE_BASIC_MONTHLY as string,
    price: 49.5,
    displayPrice: "49,50",
  },
  "premium-monthly": {
    planType: "premium",
    billingType: "monthly",
    priceId: import.meta.env.VITE_PREMIUM_MONTHLY as string,
    price: 89.5,
    displayPrice: "89,50",
  },
  // Yearly plans
  "basic-yearly": {
    planType: "basic",
    billingType: "yearly",
    priceId: import.meta.env.VITE_BASIC_YEARLY as string,
    price: 41.25,
    displayPrice: "41,25",
  },
  "premium-yearly": {
    planType: "premium",
    billingType: "yearly",
    priceId: import.meta.env.VITE_PREMIUM_YEARLY as string,
    price: 74.58,
    displayPrice: "74,58",
  },
};

export const getPlanConfig = (
  planType: string,
  billingType: string,
): PlanConfig | null => {
  const key = `${planType}-${billingType}`;
  return PLAN_CONFIGS[key] || null;
};
