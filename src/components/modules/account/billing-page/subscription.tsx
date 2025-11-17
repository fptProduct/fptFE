import { useEffect } from "react";
import { useNavigate } from "react-router";

import PopupSubscription from "@/components/app/popup-subcription";

import { RouteNames } from "@/services/app/route-names";

interface SubscriptionProps {
  isSubscriptionDisabled: boolean;
}
const Subscription = ({ isSubscriptionDisabled }: SubscriptionProps) => {
  const navigate = useNavigate();

  useEffect(() => {
    if (isSubscriptionDisabled) {
      navigate(`${RouteNames.Billing}?tab=billing`, { replace: true });
    }
  }, [isSubscriptionDisabled]);

  return (
    <div>
      <PopupSubscription />
    </div>
  );
};

export default Subscription;
