import { create } from "zustand";

import { MembershipActions } from "./actions";

interface MembershipStore {
  usedGlowaves: number;
  totalGlowaves: number;
  fetchMembership: () => Promise<void>;
  setGlowaves: (usedGlowaves: number, totalGlowaves: number) => void;
}

export const useMembershipStore = create<MembershipStore>((set) => ({
  usedGlowaves: 0,
  totalGlowaves: 0,
  setGlowaves: (usedGlowaves, totalGlowaves) =>
    set({ usedGlowaves, totalGlowaves }),
  fetchMembership: async () => {
    try {
      const res = await MembershipActions.GetMembership();
      set({
        usedGlowaves: res.payload.usedGlowaves,
        totalGlowaves: res.payload.totalGlowaves,
      });
    } catch (error) {
      console.log(error);
    }
  },
}));
