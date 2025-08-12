import { useEffect, useRef } from "react";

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
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [onClose]);

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "input-gradient filter-blur input-border absolute left-0 top-full z-50 w-[232px] rounded-xl border py-[10px] transition-all duration-300 ease-in-out",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
    >
      <div className="input-border border-b px-[18px] pb-3 text-sm font-medium text-mutedPurpleGray">
        Rechercher
      </div>
      <div className="flex flex-col px-[10px] pt-1">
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
