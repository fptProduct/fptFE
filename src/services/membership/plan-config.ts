import { PlanConfig } from "./types";

type PlanPriceKey =
  | "basic-monthly"
  | "basic-yearly"
  | "premium-monthly"
  | "premium-yearly";

export const DEFAULT_PLAN_PRICES: Record<PlanPriceKey, number> = {
  "basic-monthly": 15,
  "basic-yearly": 12,
  "premium-monthly": 35,
  "premium-yearly": 29,
};

export const DISCOUNT_PLAN_PRICES: Record<PlanPriceKey, number> = {
  "basic-monthly": 10,
  "basic-yearly": 8,
  "premium-monthly": 25,
  "premium-yearly": 21,
};

export const PLAN_CONFIGS: Record<string, PlanConfig> = {
  // Monthly plans
  "basic-monthly": {
    planType: "basic",
    billingType: "monthly",
    priceId: import.meta.env.VITE_BASIC_MONTHLY as string,
    price: DEFAULT_PLAN_PRICES["basic-monthly"],
    displayPrice: `${DEFAULT_PLAN_PRICES["basic-monthly"]}`,
  },
  "premium-monthly": {
    planType: "premium",
    billingType: "monthly",
    priceId: import.meta.env.VITE_PREMIUM_MONTHLY as string,
    price: DEFAULT_PLAN_PRICES["premium-monthly"],
    displayPrice: `${DEFAULT_PLAN_PRICES["premium-monthly"]}`,
  },
  // Yearly plans
  "basic-yearly": {
    planType: "basic",
    billingType: "yearly",
    priceId: import.meta.env.VITE_BASIC_YEARLY as string,
    price: DEFAULT_PLAN_PRICES["basic-yearly"],
    displayPrice: `${DEFAULT_PLAN_PRICES["basic-yearly"]}`,
  },
  "premium-yearly": {
    planType: "premium",
    billingType: "yearly",
    priceId: import.meta.env.VITE_PREMIUM_YEARLY as string,
    price: DEFAULT_PLAN_PRICES["premium-yearly"],
    displayPrice: `${DEFAULT_PLAN_PRICES["premium-yearly"]}`,
  },
};

export const getPlanConfig = (
  planType: string,
  billingType: string,
): PlanConfig | null => {
  const key = `${planType}-${billingType}`;
  return PLAN_CONFIGS[key] || null;
};

export const getPlanPrice = (
  planType: string,
  billingType: string,
  enableDiscount: boolean,
): number | null => {
  const key = `${planType}-${billingType}` as PlanPriceKey;
  const prices = enableDiscount ? DISCOUNT_PLAN_PRICES : DEFAULT_PLAN_PRICES;
  return prices[key] ?? null;
};

export type PricingMatrix = {
  isPricingDiscountEnabled: boolean;
  basicMonthlyPrice: number;
  premiumMonthlyPrice: number;
  basicYearlyPrice: number;
  premiumYearlyPrice: number;
};

export const getPricingMatrix = (): PricingMatrix => {
  const isPricingDiscountEnabled =
    String(
      import.meta.env.VITE_ENABLE_PRICING_DISCOUNT ?? "false",
    ).toLowerCase() === "true";

  return {
    isPricingDiscountEnabled,
    basicMonthlyPrice:
      getPlanPrice("basic", "monthly", isPricingDiscountEnabled) ?? 15,
    premiumMonthlyPrice:
      getPlanPrice("premium", "monthly", isPricingDiscountEnabled) ?? 35,
    basicYearlyPrice:
      getPlanPrice("basic", "yearly", isPricingDiscountEnabled) ?? 12,
    premiumYearlyPrice:
      getPlanPrice("premium", "yearly", isPricingDiscountEnabled) ?? 29,
  };
};
