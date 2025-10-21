import AppIcon from "@/components/app/app-icon";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";

interface DropdownOptionProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  options: { value: string; label: string; disabled: boolean }[];
  selectedValue: string;
  handleSelect: (value: string) => void;
  className?: string;
  classNameContent?: string;
  disabled?: boolean;
}

const DropdownOption = ({
  isOpen,
  setIsOpen,
  options,
  selectedValue,
  handleSelect,
  className = "",
  classNameContent = "",
  disabled = false,
}: DropdownOptionProps) => {
  return (
    <Popover
      open={!disabled && isOpen}
      onOpenChange={disabled ? () => {} : setIsOpen}
    >
      <PopoverTrigger
        disabled={disabled}
        className={cn(
          "input-border w-[145px] rounded-xl border bg-indigoBlackTransparent",
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
      >
        <div
          className={cn(
            "relative flex h-[35px] w-full items-center justify-between px-3 py-2",
            disabled ? "cursor-not-allowed" : "cursor-pointer",
          )}
        >
          <span className="text-sm font-medium">{selectedValue}</span>
          <AppIcon src="/assets/select-icon.svg#id" width={6} height={12} />
        </div>
      </PopoverTrigger>
      <PopoverContent
        className={cn(
          "background-calendar input-border filter-blur rounded-xl border p-0",
          classNameContent,
        )}
      >
        <div className="flex w-full flex-col gap-1 rounded-xl p-[10px] text-sm font-medium">
          {options.map((option) => (
            <span
              key={option.value}
              className={cn(
                "rounded-[6px] p-[6px] transition-all duration-200",
                option.disabled
                  ? "cursor-not-allowed text-lavenderGray/50"
                  : "cursor-pointer hover:bg-lavenderGray/10",
              )}
              onClick={() => !option.disabled && handleSelect(option.value)}
            >
              {option.label}
            </span>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default DropdownOption;
