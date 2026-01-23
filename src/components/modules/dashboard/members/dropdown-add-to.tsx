import { useRef } from "react";

import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

interface DropdownAddToProps {
  isOpen: boolean;
  onClose: () => void;
  options: { value: string; label: string }[];
  selectedValues?: string[];
  handleSelect: (
    event: React.MouseEvent<HTMLSpanElement, MouseEvent>,
    value: string,
    label: string,
  ) => void;
  className?: string;
}
const DropdownAddTo = ({
  isOpen,
  options,
  onClose,
  selectedValues = [],
  handleSelect,
  className = "",
}: DropdownAddToProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "input-gradient filter-blur input-border absolute left-0 top-[38px] z-50 w-[232px] rounded-xl border py-[10px] transition-all duration-300 ease-in-out",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
    >
      <div className="input-border border-b px-[18px] pb-3 text-sm font-medium text-mutedPurpleGray">
        Rechercher
      </div>
      <div className="flex h-max max-h-[132px] flex-col overflow-auto overflow-y-auto px-[10px] pt-1">
        {options.map((option) => {
          const isSelected = selectedValues.includes(option.value);
          return (
            <span
              key={option.value}
              className={cn(
                "cursor-pointer rounded-[6px] p-[6px] text-sm font-medium transition-all duration-200 hover:bg-lavenderGray/10",
                isSelected && "bg-lavenderGray/20",
              )}
              onClick={(e) => handleSelect(e, option.value, option.label)}
            >
              {option.label}
            </span>
          );
        })}
      </div>
      <div className="input-border mt-1 border-t px-[10px] pt-3">
        <CommonButton
          type="button"
          variant="primary"
          className="w-full"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        >
          <span className="text-sm">Confirmer</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default DropdownAddTo;
