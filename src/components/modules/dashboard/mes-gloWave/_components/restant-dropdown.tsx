import { useNavigate } from "react-router";

import CommonButton from "@/components/common/button";

import { RouteNames } from "@/services/app/route-names";
import { useUserStores } from "@/services/user/stores";

interface RestantDropdownProps {
  current: number;
  total: number;
  onManage?: () => void;
}

const RestantDropdown = ({
  current,
  // total
}: RestantDropdownProps) => {
  const navigate = useNavigate();
  const { user } = useUserStores();

  const isSubscriptionDisabled = Boolean(
    user?.isInMembershipTeam && !user?.isMembership,
  );
  const isDisabled = user?.role !== "OWNER";
  const isButtonDisabled =
    isSubscriptionDisabled || isDisabled || user.userType === "R";

  return (
    <div className="w-[232px] bg-glassWhite p-3 text-white">
      {/* Content */}
      <div className="flex flex-col items-center gap-4 text-center">
        {/* Count display */}
        <div className="text-xl font-bold">
          <span className="text-sm font-normal">Disponible : </span>
          {current}

          {/* {current}
          <span className="text-sm font-normal">
            /{total} GloWave {total === 1 ? "Profile" : "Profiles"} restant
            {total === 1 ? "" : "s"}
          </span> */}
        </div>

        {/* Manage button */}
        <CommonButton
          variant="primary"
          className="w-full"
          disabled={isButtonDisabled}
          onClick={() => navigate(`${RouteNames.Billing}?tab=subscription`)}
        >
          Gérer
        </CommonButton>
      </div>
    </div>
  );
};

export default RestantDropdown;
