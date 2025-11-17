// import { useEffect } from "react";
// import { useNavigate } from "react-router";

// import { RouteNames } from "@/services/app/route-names";
import PopupSubscription from "@/components/app/popup-subcription";

// interface SubscriptionProps {
//   isSubscriptionDisabled: boolean;
// }
const Subscription = () => {
  // const navigate = useNavigate();

  // useEffect(() => {
  //   if (isSubscriptionDisabled) {
  //     navigate(`${RouteNames.Billing}?tab=billing`, { replace: true });
  //   }
  // }, [isSubscriptionDisabled]);

  return (
    <div>
      <PopupSubscription />
    </div>
  );
};

export default Subscription;
