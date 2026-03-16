import { useEffect, useMemo, useRef, useState } from "react";

import CommonButton from "@/components/common/button";
import { Button } from "@/components/ui/button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";
import { formatPackageName } from "@/utils/format-package-name";

import Check from "../notification-push-page/check";

export type MembershipOption = {
  label: string;
  value: string;
};

const MEMBERSHIP_OPTIONS: MembershipOption[] = [
  { label: "Sans plan", value: "NO_PLAN" },
  { label: "Free", value: "FREE" },
  {
    label: `${formatPackageName("BASIC")} mensuel`,
    value: "BASIC_MONTHLY",
  },
  {
    label: `${formatPackageName("BASIC")} annuel`,
    value: "BASIC_YEARLY",
  },
  {
    label: `${formatPackageName("PREMIUM")} mensuel`,
    value: "PREMIUM_MONTHLY",
  },
  {
    label: `${formatPackageName("PREMIUM")} annuel`,
    value: "PREMIUM_YEARLY",
  },
];

interface MembershipFilterProps {
  selectedValues: string[];
  onSelectionChange: (values: string[]) => void;
  className?: string;
}

const MembershipFilter = ({
  selectedValues,
  onSelectionChange,
  className = "",
}: MembershipFilterProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropdownRef, () => setIsOpen(false));

  const [localSelected, setLocalSelected] = useState<Record<string, boolean>>(
    {},
  );

  useEffect(() => {
    if (!isOpen) return;
    const next: Record<string, boolean> = {};
    selectedValues.forEach((value) => (next[value] = true));
    setLocalSelected(next);
  }, [isOpen, selectedValues]);

  const allSelected = useMemo(() => {
    if (!MEMBERSHIP_OPTIONS.length) return false;
    return MEMBERSHIP_OPTIONS.every((option) => localSelected[option.value]);
  }, [localSelected]);

  const toggleAll = (checked: boolean) => {
    const next: Record<string, boolean> = {};
    if (checked) {
      MEMBERSHIP_OPTIONS.forEach((option) => (next[option.value] = true));
    }
    setLocalSelected(next);
  };

  const toggleOne = (value: string, checked: boolean) => {
    setLocalSelected((prev) => ({ ...prev, [value]: checked }));
  };

  const handleApply = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const selected = MEMBERSHIP_OPTIONS.filter(
      (option) => localSelected[option.value],
    ).map((option) => option.value);
    onSelectionChange(selected);
    setIsOpen(false);
  };

  const getDisplayText = () => {
    if (selectedValues.length === 0) {
      return "Abonnement";
    }
    if (selectedValues.length === 1) {
      const option = MEMBERSHIP_OPTIONS.find(
        (opt) => opt.value === selectedValues[0],
      );
      return option?.label || "Abonnement";
    }
    return `${selectedValues.length} sélectionnés`;
  };

  return (
    <div className={cn("relative", className)} ref={dropdownRef}>
      <div className="hidden lg:flex">
        <Button
          variant="outline"
          onClick={() => setIsOpen(!isOpen)}
          className={cn(
            "input-border input-gradient flex h-[33px] items-center gap-[6px] rounded-xl px-3 py-[7px]",
          )}
        >
          <span className="text-sm font-medium text-lavenderGray">
            {getDisplayText()}
          </span>
          <img src="/assets/chevron-down-icon.svg#id" width={10} height={10} />
        </Button>
      </div>
      <Button
        variant="outline"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "input-border input-gradient flex h-[33px] items-center gap-[6px] rounded-xl px-3 py-[7px] lg:hidden",
        )}
      >
        <span className="text-xs font-medium text-lavenderGray">
          {getDisplayText()}
        </span>
        <img src="/assets/chevron-down-icon.svg#id" width={10} height={10} />
      </Button>

      {isOpen && (
        <div
          className={cn(
            "input-gradient filter-blur input-border absolute left-0 right-0 top-[38px] z-50 w-[calc(100vw-2rem)] max-w-[232px] rounded-xl border py-[10px] transition-all duration-300 ease-in-out",
          )}
        >
          <div className="input-border border-b px-[18px] pb-3 text-sm font-medium text-[#787580]">
            Abonnement
          </div>
          <div className="h-max max-h-[200px] overflow-y-auto px-[10px]">
            <Check
              title="Tout"
              checked={allSelected}
              onCheckedChange={toggleAll}
            />
            {MEMBERSHIP_OPTIONS.map((option) => (
              <Check
                key={option.value}
                title={option.label}
                checked={!!localSelected[option.value]}
                onCheckedChange={(c) => toggleOne(option.value, c)}
              />
            ))}
          </div>

          <div className="pl-[18px] pr-[26px]">
            <CommonButton
              type="button"
              className="mt-[15px] w-full px-[10px]"
              onClick={handleApply}
            >
              <span className="text-base">Valider</span>
            </CommonButton>
          </div>
        </div>
      )}
    </div>
  );
};

export default MembershipFilter;
