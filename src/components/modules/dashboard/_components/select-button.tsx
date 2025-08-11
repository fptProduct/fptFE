import { cn } from "@/lib/utils";

interface SelectButtonProps {
  title: string;
  onClick?: () => void;
  className?: string;
}
const SelectButton = ({
  title,
  onClick,
  className = "",
}: SelectButtonProps) => {
  return (
    <div
      className={cn(
        "input-border input-gradient flex h-[35px] w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2 text-sm font-medium",
        className,
      )}
      onClick={onClick}
    >
      {title}
      <img src="/assets/select-icon.svg" />
    </div>
  );
};

export default SelectButton;
