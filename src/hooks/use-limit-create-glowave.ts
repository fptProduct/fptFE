import { useMembershipStore } from "@/services/membership/stores";

const useLimitCreateGlowave = () => {
  const { tier, usedGlowave } = useMembershipStore();

  if (tier === "FREE" && usedGlowave === 1) return true;
  if (tier === "BASIC" && usedGlowave === 2) return true;
  return false;
};

export default useLimitCreateGlowave;
