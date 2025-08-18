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
  options: { value: string; label: string }[];
  selectedValue: string;
  handleSelect: (value: string) => void;
  className?: string;
  classNameContent?: string;
}

const DropdownOption = ({
  isOpen,
  setIsOpen,
  options,
  selectedValue,
  handleSelect,
  className = "",
  classNameContent = "",
}: DropdownOptionProps) => {
  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger
        className={cn(
          "input-border w-[145px] rounded-xl border bg-indigoBlackTransparent",
          className,
        )}
      >
        <div className="relative flex h-[35px] w-full cursor-pointer items-center justify-between px-3 py-2">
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
              className="cursor-pointer rounded-[6px] p-[6px] transition-all duration-200 hover:bg-lavenderGray/10"
              onClick={() => handleSelect(option.value)}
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
