import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface SelectMenuProps {
  selectedValue: string;
  onOpen: () => void;
  className?: string;
  disabled?: boolean;
}
const SelectMenu = ({
  selectedValue,
  onOpen,
  className = "",
  disabled = false,
}: SelectMenuProps) => {
  return (
    <div
      className={cn(
        "relative flex h-[35px] w-[145px] cursor-pointer items-center justify-between rounded-xl bg-indigoBlackTransparent px-3 py-2",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
      onClick={disabled ? undefined : onOpen}
    >
      <span className="text-sm font-medium">{selectedValue}</span>
      <AppIcon src="/assets/select-icon.svg#id" width={6} height={12} />
    </div>
  );
};

export default SelectMenu;
