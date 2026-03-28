import { create } from "zustand";

import { formatPackageName } from "@/utils/format-package-name";

import { MembershipActions } from "./actions";
import type { NextBilling, PriceId } from "./types";

interface MembershipStore {
  usedGlowave: number;
  totalGlowave: number;
  stripePriceId: PriceId | null;
  paymentType: "MONTHLY" | "YEARLY" | null;
  pricing: number | null;
  amount: number | null;
  subscriptionExtraGlowaves: number | null;
  expiredAt: string | null;
  createdAt: string | null;
  isTrial: boolean | null;
  isCancelSubscription: boolean | null;
  subscriptionPriceId: PriceId | null;
  tier: "FREE" | "BASIC" | "PREMIUM" | null;
  nextBilling: NextBilling | null;
  fetchMembership: () => Promise<void>;
  setGlowaves: (usedGlowave: number, totalGlowave: number) => void;
  setStripePriceId: (stripePriceId: PriceId) => void;
  getMembershipType: () => "Free" | "Basic" | "Premium";
  getPlanDisplayName: () => string;
  getPackageName: () => string;
  getPaymentPeriod: () => string;
  getCurrentPackage: () => string;
  totalPrice: () => number;
  getRemainingDays: () => number;
}

// Helper function to get plan type from stripePriceId
export const getPlanTypeFromPriceId = (
  stripePriceId: PriceId | null,
): "Free" | "Basic" | "Premium" => {
  const id = (stripePriceId ?? "").trim() as PriceId | "";
  if (!id) return "Free";

  const basicPriceIds: PriceId[] = [
    import.meta.env.VITE_BASIC_MONTHLY as string, // Glowave Basic Monthly
    import.meta.env.VITE_BASIC_YEARLY as string, // Glowave Basic Yearly
  ];

  const premiumPriceIds: PriceId[] = [
    import.meta.env.VITE_PREMIUM_MONTHLY as string, // Glowave Premium Monthly
    import.meta.env.VITE_PREMIUM_YEARLY as string, // Glowave Premium Yearly
  ];

  if (basicPriceIds.includes(id as PriceId)) return "Basic";
  if (premiumPriceIds.includes(id as PriceId)) return "Premium";
  return "Free";
};

export const useMembershipStore = create<MembershipStore>((set, get) => ({
  usedGlowave: 0,
  totalGlowave: 0,
  subscriptionExtraGlowaves: 0,
  stripePriceId: null,
  paymentType: null,
  pricing: null,
  amount: null,
  expiredAt: null,
  createdAt: null,
  isTrial: null,
  isCancelSubscription: null,
  tier: null,
  nextBilling: null,
  subscriptionPriceId: null,

  setGlowaves: (usedGlowave, totalGlowave) =>
    set({ usedGlowave, totalGlowave }),
  setStripePriceId: (stripePriceId) => set({ stripePriceId }),
  fetchMembership: async () => {
    try {
      const res = await MembershipActions.GetMembership();
      set({
        usedGlowave: res.payload.usedGlowave,
        totalGlowave: res.payload.totalGlowave,
        stripePriceId:
          res.payload.stripePriceId || res.payload.subscriptionPriceId,
        paymentType: res.payload.paymentType,
        pricing: res.payload.pricing,
        amount: res.payload.amount,
        subscriptionExtraGlowaves: res.payload.subscriptionExtraGlowaves,
        expiredAt: res.payload.expiredAt,
        createdAt: res.payload.createdAt,
        isTrial: res.payload.isTrial,
        isCancelSubscription: res.payload.isCancelSubscription,
        tier: res.payload.tier,
        nextBilling: res.payload.nextBilling,
      });
    } catch (error) {
      console.log(error);
    }
  },
  getMembershipType: () => {
    const { stripePriceId } = get();
    return getPlanTypeFromPriceId(stripePriceId);
  },
  getPlanDisplayName: () => {
    const { stripePriceId } = get();
    const planType = getPlanTypeFromPriceId(stripePriceId);

    switch (planType) {
      case "Basic":
        return "Basic";
      case "Premium":
        return "Premium";
      default:
        return "Free";
    }
  },
  getPaymentPeriod: () => {
    const { paymentType } = get();

    if (paymentType === "MONTHLY") return "mois";
    if (paymentType === "YEARLY") return "an";
    return "";
  },
  getCurrentPackage: () => {
    const { stripePriceId, paymentType } = get();
    const planType = getPlanTypeFromPriceId(stripePriceId);

    if (!stripePriceId) return "Free";
    return `${planType}-${paymentType?.toLowerCase() || ""}`;
  },

  // Helper functions format package name for tier
  getPackageName: () => {
    return formatPackageName(get().tier);
  },

  totalPrice: () => {
    const { totalGlowave, pricing } = get();

    if (!pricing) return 0;

    const priceNum = parseFloat(pricing.toString());
    return isNaN(priceNum) ? 0 : totalGlowave * priceNum;
  },

  getRemainingDays: () => {
    const { expiredAt } = get();

    if (!expiredAt) return 0;

    const expired = new Date(expiredAt).getTime();
    const now = Date.now();
    const msPerDay = 1000 * 60 * 60 * 24;

    const remainingMs = Math.max(0, expired - now);

    return Math.max(0, Math.ceil(remainingMs / msPerDay));
  },
}));
