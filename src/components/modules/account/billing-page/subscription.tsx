import { useEffect } from "react";
import { useNavigate } from "react-router";

import PopupSubscription from "@/components/app/popup-subcription";

import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

const Subscription = () => {
  const { user } = useUserStores();
  const navigate = useNavigate();

  const isDisabled = user?.role !== "OWNER";

  useEffect(() => {
    if (isDisabled) {
      navigate(`${RouteNames.Billing}?tab=billing`);
    }
  }, [isDisabled, navigate]);

  if (isDisabled) return null;

  return <PopupSubscription />;
};

export default Subscription;
