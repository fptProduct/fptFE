import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

interface DropdownOptionProps {
  isOpen: boolean;
  onClose: () => void;
  options: { value: string; label: string }[];
  handleSelect: (
    event: React.MouseEvent<HTMLSpanElement, MouseEvent>,
    value: string,
  ) => void;
  className?: string;
}

const DropdownOption = ({
  isOpen,
  options,
  onClose,
  handleSelect,
  className = "",
}: DropdownOptionProps) => {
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
        "background-calendar input-border filter-blur absolute -left-[44px] top-full z-50 flex w-[232px] flex-col gap-1 rounded-xl p-[10px] text-sm font-medium transition-all duration-300 ease-in-out",
        isOpen ? "opacity-100" : "pointer-events-none opacity-0",
        className,
      )}
    >
      {options.map((option) => (
        <span
          key={option.value}
          className="cursor-pointer rounded-[6px] p-[6px] transition-all duration-200 hover:bg-lavenderGray/10"
          onClick={(e) => handleSelect(e, option.value)}
        >
          {option.label}
        </span>
      ))}
    </div>
  );
};

export default DropdownOption;
