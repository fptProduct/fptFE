import { PlanConfig } from "./types";

export const PLAN_CONFIGS: Record<string, PlanConfig> = {
  // Monthly plans
  "basic-monthly": {
    planType: "basic",
    billingType: "monthly",
    priceId: import.meta.env.VITE_BASIC_MONTHLY as string,
    price: 15,
    displayPrice: "15",
  },
  "premium-monthly": {
    planType: "premium",
    billingType: "monthly",
    priceId: import.meta.env.VITE_PREMIUM_MONTHLY as string,
    price: 35,
    displayPrice: "35",
  },
  // Yearly plans
  "basic-yearly": {
    planType: "basic",
    billingType: "yearly",
    priceId: import.meta.env.VITE_BASIC_YEARLY as string,
    price: 12,
    displayPrice: "12",
  },
  "premium-yearly": {
    planType: "premium",
    billingType: "yearly",
    priceId: import.meta.env.VITE_PREMIUM_YEARLY as string,
    price: 29,
    displayPrice: "29",
  },
};

export const getPlanConfig = (
  planType: string,
  billingType: string,
): PlanConfig | null => {
  const key = `${planType}-${billingType}`;
  return PLAN_CONFIGS[key] || null;
};
