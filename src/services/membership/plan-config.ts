import { PlanConfig } from "./types";

export const PLAN_CONFIGS: Record<string, PlanConfig> = {
  // Monthly plans
  "basic-monthly": {
    planType: "basic",
    billingType: "monthly",
    priceId: "price_1SDHDzBqUyG9ERI1WUXLJGjq",
    price: 49.5,
    displayPrice: "49,50",
  },
  "premium-monthly": {
    planType: "premium",
    billingType: "monthly",
    priceId: "price_1SDHEdBqUyG9ERI1GheObSUh",
    price: 89.5,
    displayPrice: "89,50",
  },
  // Yearly plans
  "basic-yearly": {
    planType: "basic",
    billingType: "yearly",
    priceId: "price_1SDH2ABqUyG9ERI1sq01lrLT",
    price: 41.25,
    displayPrice: "41,25",
  },
  "premium-yearly": {
    planType: "premium",
    billingType: "yearly",
    priceId: "price_1SDHAaBqUyG9ERI1m32ES89g",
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
