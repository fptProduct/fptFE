import { create } from "zustand";

import { MembershipActions } from "./actions";
import { PriceId } from "./types";

interface MembershipStore {
  usedGlowave: number;
  totalGlowave: number;
  stripePriceId: PriceId | null;
  fetchMembership: () => Promise<void>;
  setGlowaves: (usedGlowaves: number, totalGlowaves: number) => void;
  setStripePriceId: (stripePriceId: PriceId) => void;
  getMembershipType: () => "free" | "basic" | "premium";
  getPlanDisplayName: () => string;
}

// Helper function to get plan type from stripePriceId
const getPlanTypeFromPriceId = (
  stripePriceId: PriceId | null,
): "free" | "basic" | "premium" => {
  if (!stripePriceId) return "free";

  const basicPriceIds = [
    "price_1SDHDzBqUyG9ERI1WUXLJGjq", // Glowave Basic Monthly
    "price_1SDH2ABqUyG9ERI1sq01lrLT", // Glowave Basic Yearly
  ];

  const premiumPriceIds = [
    "price_1SDHEdBqUyG9ERI1GheObSUh", // Glowave Premium Monthly
    "price_1SDHAaBqUyG9ERI1m32ES89g", // Glowave Premium Yearly
  ];

  if (basicPriceIds.includes(stripePriceId)) return "basic";
  if (premiumPriceIds.includes(stripePriceId)) return "premium";
  return "free";
};

export const useMembershipStore = create<MembershipStore>((set, get) => ({
  usedGlowave: 0,
  totalGlowave: 0,
  stripePriceId: null,
  setGlowaves: (usedGlowave, totalGlowave) =>
    set({ usedGlowave, totalGlowave }),
  setStripePriceId: (stripePriceId) => set({ stripePriceId }),
  fetchMembership: async () => {
    try {
      const res = await MembershipActions.GetMembership();
      set({
        usedGlowave: res.payload.usedGlowave,
        totalGlowave: res.payload.totalGlowave,
        stripePriceId: res.payload.stripePriceId,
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
      case "basic":
        return "Basic";
      case "premium":
        return "Premium";
      default:
        return "Free";
    }
  },
}));
