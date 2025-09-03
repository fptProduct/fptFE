import { Progress } from "@/components/ui/progress";

import Logo from "@/assets/Logo.svg";
import { cn } from "@/lib/utils";

interface PackProgressProps {
  current: number;
  total: number;
  className?: string;
  onManage?: () => void;
}

const PackProgress = ({
  current,
  total,
  className,
  onManage,
}: PackProgressProps) => {
  const percentage = (current / total) * 100;

  return (
    <div
      className={cn(
        "bg-sideBar rounded-xl border border-solid p-[10px] transition-transform duration-200",
        className,
      )}
    >
      <div className="mb-2 flex items-center justify-between gap-2 pb-[10px] lg:pb-0">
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
      </div>

      <Progress
        value={percentage}
        className="mb:mb-[10px] h-[3px] w-full rounded-full bg-[#FFFFFF26] lg:mb-3"
      />

      <button
        className="button-sidebar hidden w-full rounded-xl border-[1px] border-solid border-boderSidebar px-[30px] py-[6px] text-xs text-lavenderGray transition-all duration-200 hover:scale-105 hover:bg-lavenderGray/10 hover:shadow-md lg:block"
        onClick={onManage}
      >
        Modifier votre pack
      </button>
    </div>
  );
};

export default PackProgress;
