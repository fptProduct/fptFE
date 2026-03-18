import { useNavigate } from "react-router";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { useMembershipStore } from "@/services/membership/stores";
import { useUserStores } from "@/services/user/stores";

interface PackProgressProps {
  packageName: string | null;
  total: number;
  className?: string;
}

const PackProgress = ({
  // total,
  packageName,
  className,
}: PackProgressProps) => {
  const navigate = useNavigate();
  const { user } = useUserStores();
  const { isTrial, getRemainingDays } = useMembershipStore();

  const isSubscriptionDisabled = Boolean(
    user?.isInMembershipTeam && !user?.isMembership,
  );

  const isDisabled = user?.role !== "OWNER";
  const isButtonDisabled =
    isSubscriptionDisabled || isDisabled || user.userType === "R";

  return (
    <div
      className={cn(
        "bg-sideBar rounded-xl border border-solid p-[10px] transition-transform duration-200",
        className,
      )}
    >
      {/* <div className="mb-2 flex items-center justify-between gap-2 pb-[10px] lg:pb-0">
        <div className="flex items-center gap-2">
          <img
            src={Logo}
            alt="logo"
            className="size-[18px] transition-transform duration-200 hover:scale-110"
          />
          <span className="text-xs text-white">Votre pack</span>
        </div>
        <span className="text-xs text-lightPurple">
          {current}/{total}
        </span>
      </div> */}
      <div className="mb-[6px] flex items-center justify-center">
        {isTrial ? (
          <p className="text-sm font-medium text-LavenderMist">
            Encore {getRemainingDays()} jours
          </p>
        ) : (
          <p className="text-sm font-medium text-LavenderMist">
            {packageName}
            {/* · {total} GloWave{" "}
            {total === 1 ? "Profile" : "Profiles"} */}
          </p>
        )}
      </div>

      <button
        className={cn(
          "button-sidebar card-border-4 w-full gap-[2px] rounded-xl px-[30px] py-[6px] text-xs font-medium text-lavenderGray transition-all duration-200 flex-center hover:scale-[1.01] hover:bg-lavenderGray/10 hover:shadow-md",
          isButtonDisabled ? "cursor-not-allowed opacity-50" : "",
        )}
        onClick={() => navigate(`${RouteNames.Billing}?tab=subscription`)}
        disabled={isButtonDisabled}
      >
        <img src="/assets/arrow-circle-up.svg" alt="" />
        {isTrial ? <span>Période d’essai</span> : <span>Upgrade</span>}
      </button>
    </div>
  );
};

export default PackProgress;
