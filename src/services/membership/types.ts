export type PayloadMembership = {
  totalGlowaves: number;
  usedGlowaves: number;
};

export type MembershipResponse = {
  status: boolean;
  payload: PayloadMembership;
};
