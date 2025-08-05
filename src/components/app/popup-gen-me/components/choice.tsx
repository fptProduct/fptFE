import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface ChoiceProps {
  icon: string;
  title: string;
  desc: string;
  className?: string;
  onClick?: () => void;
  rightIcon?: React.ReactNode;
}
const Choice = ({
  icon,
  title,
  desc,
  className = "",
  onClick,
  rightIcon,
}: ChoiceProps) => {
  return (
    <div
      className={cn(
        "flex w-full cursor-pointer items-center gap-[15px]",
        className,
      )}
      onClick={onClick}
    >
      <div className="flex size-[60px] items-center justify-center rounded-[9px] bg-charcoalPurple">
        <AppIcon src={icon} width={32} height={32} />
      </div>
      <div className="flex flex-1 flex-col justify-center">
        <p className="text-base font-medium">{title}</p>
        <span className="mt-1 text-sm font-medium text-lavenderGray">
          {desc}
        </span>
      </div>

      <div>
        {rightIcon || (
          <AppIcon src="/assets/chevron-icon.svg" width={7} height={14} />
        )}
      </div>
    </div>
  );
};

export default Choice;
