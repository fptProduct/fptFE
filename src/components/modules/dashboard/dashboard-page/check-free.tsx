import { useNavigate } from "react-router-dom";

import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

interface CheckFreeProps {
  className?: string;
}
const CheckFree = ({ className }: CheckFreeProps) => {
  const navigate = useNavigate();

  return (
    <div
      className={cn(
        "absolute left-0 top-0 z-10 flex h-full w-full flex-col items-center justify-center gap-4 rounded-[18px] bg-black/80 px-[50px] text-center text-base lg:text-sm xl:text-base",
        className,
      )}
    >
      <p>Débloquer la puissance des statistiques</p>
      <button
        className={cn(
          "button-sidebar card-border-4 gap-[2px] rounded-xl px-[30px] py-[6px] text-xs font-medium text-lavenderGray transition-all duration-200 flex-center hover:scale-[1.01] hover:bg-lavenderGray/10 hover:shadow-md",
        )}
        onClick={() => navigate(`${RouteNames.Billing}?tab=subscription`)}
      >
        <img src="/assets/arrow-circle-up.svg" alt="" />
        <span>Upgrade</span>
      </button>
    </div>
  );
};

export default CheckFree;
