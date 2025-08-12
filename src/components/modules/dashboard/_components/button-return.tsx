import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface ButtonReturnProps {
  onClick?: () => void;
  className?: string;
}
const ButtonReturn = ({ onClick, className = "" }: ButtonReturnProps) => {
  return (
    <div
      className={cn(
        "flex h-max w-max cursor-pointer items-center justify-center gap-0 rounded-[6px] md:h-[31px] md:w-[72px] md:gap-[6px] md:bg-phantomGrape",
        className,
      )}
      onClick={onClick}
    >
      <AppIcon
        src="/assets/return-icon.svg#id"
        width={5}
        height={8}
        className="hidden md:block"
      />
      <AppIcon
        src="/assets/arrow-left-icon.svg#id"
        width={18}
        height={18}
        className="block md:hidden"
      />
      <span className="hidden text-sm font-medium text-white md:block">
        Retour
      </span>
    </div>
  );
};

export default ButtonReturn;
