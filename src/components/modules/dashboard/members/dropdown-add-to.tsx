import { useRef } from "react";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";

interface DropdownAddToProps {
  isOpen: boolean;
  onClose: () => void;
  options: { value: string; label: string }[];
  handleSelect: (
    event: React.MouseEvent<HTMLSpanElement, MouseEvent>,
    value: string,
  ) => void;
  className?: string;
}
const DropdownAddTo = ({
  isOpen,
  options,
  onClose,
  handleSelect,
  className = "",
}: DropdownAddToProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropdownRef, onClose);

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
      <div className="flex h-max max-h-[130px] flex-col overflow-auto px-[10px] pt-1 custom-scrollbar">
        {options.map((option) => (
          <span
            key={option.value}
            className="cursor-pointer rounded-[6px] p-[6px] text-sm font-medium transition-all duration-200 hover:bg-lavenderGray/10"
            onClick={(e) => handleSelect(e, option.value)}
          >
            {option.label}
          </span>
        ))}
      </div>
    </div>
  );
};

export default DropdownAddTo;
