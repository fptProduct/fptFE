import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";

export type SubscriptionLimitPopupPayload = {
  title?: string;
  children?: ReactNode;
};

export type MembershipTier = "FREE" | "BASIC" | "PREMIUM";

export type SubscriptionGuardProps = {
  children: React.ReactNode;
  allowedTiers: MembershipTier[];
  accessDeniedQueryParam: string;
};

const isTierAllowed = (
  tier: MembershipTier | null,
  allowedTiers: MembershipTier[],
) => tier != null && allowedTiers.includes(tier);

const SubscriptionGuard = ({
  children,
  allowedTiers,
  accessDeniedQueryParam,
}: SubscriptionGuardProps) => {
  const navigate = useNavigate();
  const { user } = useUserStores();
  const { tier } = useMembershipStore();

  const [ready, setReady] = useState(() => {
    if (useUserStores.getState().user?.adminRole) return true;
    return useMembershipStore.getState().tier != null;
  });
  const didRedirect = useRef(false);

  useEffect(() => {
    if (user?.adminRole || tier != null) {
      setReady(true);
    }
  }, [user?.adminRole, tier]);

  useEffect(() => {
    if (!ready) return;
    if (user?.adminRole) return;
    if (isTierAllowed(tier, allowedTiers)) return;
    if (didRedirect.current) return;
    didRedirect.current = true;
    const key = encodeURIComponent(accessDeniedQueryParam);
    navigate(`${RouteNames.DashBoard}?${key}=true`, { replace: true });
  }, [
    ready,
    tier,
    allowedTiers,
    navigate,
    user?.adminRole,
    accessDeniedQueryParam,
  ]);

  if (!ready) return null;
  if (user?.adminRole || isTierAllowed(tier, allowedTiers))
    return <>{children}</>;
  return null;
};

export default SubscriptionGuard;
