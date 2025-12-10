import { create } from "zustand";

import { MembershipActions } from "./actions";
import { PriceId } from "./types";

interface MembershipStore {
  usedGlowave: number;
  totalGlowave: number;
  stripePriceId: PriceId | null;
  paymentType: "MONTHLY" | "YEARLY" | null;
  pricing: number | null;
  amount: number | null;
  expiredAt: string | null;
  createdAt: string | null;
  isTrial: boolean | null;
  isCancelled: boolean | null;
  tier: "FREE" | "BASIC" | "PREMIUM" | null;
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
  stripePriceId: null,
  paymentType: null,
  pricing: null,
  amount: null,
  expiredAt: null,
  createdAt: null,
  isTrial: null,
  isCancelled: null,
  tier: null,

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
        expiredAt: res.payload.expiredAt,
        createdAt: res.payload.createdAt,
        isTrial: res.payload.isTrial,
        isCancelled: res.payload.isCancelled,
        tier: res.payload.tier,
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

  getPackageName: () => {
    const tier = get().tier;
    switch (tier) {
      case "FREE":
        return "Free";
      case "BASIC":
        return "Basic";
      case "PREMIUM":
        return "Premium";
      default:
        return "Free";
    }
  },

  totalPrice: () => {
    const { totalGlowave, pricing } = get();

    if (!pricing) return 0;

    const priceNum = parseFloat(pricing.toString());
    return isNaN(priceNum) ? 0 : totalGlowave * priceNum;
  },

  getRemainingDays: () => {
    const { expiredAt, createdAt } = get();

    if (!expiredAt || !createdAt) return 0;

    const expired = new Date(expiredAt).getTime();
    const created = new Date(createdAt).getTime();
    const now = Date.now();
    const msPerDay = 1000 * 60 * 60 * 24;

    // Total duration from the start date to the expiration date
    const totalDurationMs = expired - created;

    // Time passed since the start date
    const elapsedTimeMs = Math.max(0, now - created);

    // Time remaining until expiration
    const remainingMs = Math.max(0, totalDurationMs - elapsedTimeMs);

    return Math.max(0, Math.ceil(remainingMs / msPerDay));
  },
}));
