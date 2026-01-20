import { useEffect, useMemo, useRef, useState } from "react";

import CommonButton from "@/components/common/button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";

import Check from "../notification-push-page/check";

interface ResellerItem {
  id: string;
  name: string;
  userId: string;
}

interface SelectResellerProps {
  className?: string;
  onClose: () => void;
  resellers: ResellerItem[];
  initialSelectedIds: string[];
  isOpen: boolean;
  setSelectedResellers: React.Dispatch<React.SetStateAction<string[]>>;
  searchQuery?: string;
  setSearchQuery?: React.Dispatch<React.SetStateAction<string>>;
}

const SelectReseller = ({
  className = "",
  onClose,
  resellers,
  initialSelectedIds,
  isOpen,
  setSelectedResellers,
  searchQuery = "",
  setSearchQuery,
}: SelectResellerProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropdownRef, onClose);

  const [localSelected, setLocalSelected] = useState<Record<string, boolean>>(
    {},
  );

  // Re-init local selection from parent each time dropdown opens
  useEffect(() => {
    if (!isOpen) return;
    const next: Record<string, boolean> = {};
    initialSelectedIds.forEach((id) => (next[id] = true));
    setLocalSelected(next);
  }, [isOpen, initialSelectedIds]);

  const allSelectableIds = useMemo(() => {
    return resellers.map((reseller) => reseller.id);
  }, [resellers]);

  const filteredResellers = useMemo(() => {
    if (!searchQuery.trim()) return resellers;
    const query = searchQuery.toLowerCase().trim();
    return resellers.filter(
      (reseller) =>
        reseller.name.toLowerCase().includes(query) ||
        reseller.userId.toLowerCase().includes(query),
    );
  }, [resellers, searchQuery]);

  const filteredSelectableIds = useMemo(() => {
    return filteredResellers.map((reseller) => reseller.id);
  }, [filteredResellers]);

  const allSelected = useMemo(() => {
    if (!filteredSelectableIds.length) return false;
    return filteredSelectableIds.every((id) => localSelected[id]);
  }, [filteredSelectableIds, localSelected]);

  const toggleAll = (checked: boolean) => {
    const next: Record<string, boolean> = { ...localSelected };
    if (checked) {
      filteredSelectableIds.forEach((id) => (next[id] = true));
    } else {
      filteredSelectableIds.forEach((id) => delete next[id]);
    }
    setLocalSelected(next);
  };

  const toggleOne = (value: string, checked: boolean) => {
    setLocalSelected((prev) => ({ ...prev, [value]: checked }));
  };

  const onValidator = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const selectedIds = allSelectableIds.filter((id) => localSelected[id]);
    setSelectedResellers(selectedIds);
    onClose?.();
  };

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "input-gradient filter-blur w-[232px] rounded-xl py-[10px]",
        className,
      )}
    >
      <div className="input-border border-b px-[18px] pb-3">
        <input
          type="text"
          placeholder="Rechercher"
          value={searchQuery}
          onChange={(e) => setSearchQuery?.(e.target.value)}
          className="w-full bg-transparent text-sm font-medium text-[#787580] outline-none placeholder:text-[#787580]"
        />
      </div>
      <div className="h-max max-h-[200px] overflow-y-auto px-[10px]">
        <Check
          title="Tout"
          checked={allSelected}
          onCheckedChange={toggleAll}
        />
        {filteredResellers.map((reseller) => (
          <Check
            key={reseller.id}
            title={reseller.name}
            icon="/assets/user-color-icon.svg"
            checked={!!localSelected[reseller.id]}
            onCheckedChange={(c) => toggleOne(reseller.id, c)}
          />
        ))}
        {filteredResellers.length === 0 && (
          <div className="px-2 py-[6px] text-sm font-medium text-[#787580]">
            Aucun résultat
          </div>
        )}
      </div>

      <div className="pl-[18px] pr-[26px]">
        <CommonButton
          type="button"
          className="mt-[15px] w-full"
          onClick={onValidator}
        >
          <span className="text-base">Valider</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default SelectReseller;
