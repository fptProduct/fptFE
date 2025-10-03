import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface ChoiceProps {
  icon: string;
  title: string;
  desc: string;
  className?: string;
  onClick?: () => void;
}
const Choice = ({
  icon,
  title,
  desc,
  className = "",
  onClick,
}: ChoiceProps) => {
  return (
    <div
      className={cn(
        "group flex w-full cursor-pointer items-center gap-[15px] rounded-xl p-1 pr-2 transition-all duration-200 hover:bg-lavenderGray/20",
        className,
      )}
      onClick={onClick}
    >
      <div className="flex size-[60px] items-center justify-center rounded-[9px] bg-charcoalPurple text-lavenderGray transition-all duration-200 group-hover:bg-[#FFFFFF26]">
        <AppIcon src={icon} width={33} height={33} />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-base font-medium">{title}</p>
        <span className="mt-1 text-sm font-medium text-lavenderGray">
          {desc}
        </span>
      </div>

      <div>
        <AppIcon src="/assets/chevron-icon.svg#id" width={7} height={14} />
      </div>
    </div>
  );
};

export default Choice;
