import { Progress } from "@/components/ui/progress";

import Logo from "@/assets/Logo.svg";

interface PackProgressProps {
  current: number;
  total: number;
}

const PackProgress = ({ current, total }: PackProgressProps) => {
  const percentage = (current / total) * 100;

  return (
    <div className="bg-sideBar rounded-[12px] border border-solid p-[10px] transition-transform duration-200 hover:scale-[1.02]">
      <div className="mb-2 flex items-center justify-between gap-2">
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
        className="mb-3 h-[3px] w-full rounded-full bg-[#FFFFFF26]"
      />

      <button className="button-sidebar w-full rounded-[12px] border-[1px] border-solid border-boderSidebar px-[30px] py-[6px] text-xs text-lavenderGray transition-all duration-200 hover:scale-105 hover:bg-lavenderGray/10 hover:shadow-md">
        Modifier votre pack
      </button>
    </div>
  );
};

export default PackProgress;
