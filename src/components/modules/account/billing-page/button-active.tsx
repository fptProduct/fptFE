import { cn } from "@/lib/utils";
interface ButtonActiveProps {
  className?: string;
  isActive: boolean;
  title: string;
  onChangeTab: () => void;
}
const ButtonActive = ({
  className = "",
  isActive,
  title,
  onChangeTab,
}: ButtonActiveProps) => {
  return (
    <div
      className={cn(
        "flex h-[31px] items-center justify-center rounded-[6px] p-2 text-sm font-medium text-white transition-all duration-300",
        isActive
          ? "cursor-default bg-[#FFFFFF1A] text-[#A673FF]"
          : "cursor-pointer bg-transparent",
        className,
      )}
      onClick={onChangeTab}
    >
      {title}
    </div>
  );
};

export default ButtonActive;
