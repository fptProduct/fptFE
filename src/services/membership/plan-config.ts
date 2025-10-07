import { PlanConfig } from "./types";

export const PLAN_CONFIGS: Record<string, PlanConfig> = {
  // Monthly plans
  "basic-monthly": {
    planType: "basic",
    billingType: "monthly",
    priceId: "price_1SDHDzBqUyG9ERI1WUXLJGjq",
    price: 4.95,
    displayPrice: "4,95",
  },
  "premium-monthly": {
    planType: "premium",
    billingType: "monthly",
    priceId: "price_1SDHEdBqUyG9ERI1GheObSUh",
    price: 8.95,
    displayPrice: "8,95",
  },
  // Yearly plans
  "basic-yearly": {
    planType: "basic",
    billingType: "yearly",
    priceId: "price_1SDH2ABqUyG9ERI1sq01lrLT",
    price: 4.13,
    displayPrice: "4,13",
  },
  "premium-yearly": {
    planType: "premium",
    billingType: "yearly",
    priceId: "price_1SDHAaBqUyG9ERI1m32ES89g",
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
