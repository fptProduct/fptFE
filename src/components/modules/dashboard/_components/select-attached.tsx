import { useEffect, useMemo, useRef, useState } from "react";

import CommonButton from "@/components/common/button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";

import Check from "../notification-push-page/check";

export type SelectAttachedType = {
  name: string;
  value: string;
};
interface SelectAttachedProps {
  className?: string;
  onClose: () => void;
  attached: SelectAttachedType[];
  initialSelectedIds: string[];
  isOpen: boolean;
  setSelectedAttached: React.Dispatch<React.SetStateAction<string[]>>;
}
const SelectAttached = ({
  className = "",
  onClose,
  attached,
  initialSelectedIds,
  isOpen,
  setSelectedAttached,
}: SelectAttachedProps) => {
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

  const allSelected = useMemo(() => {
    if (!attached.length) return false;
    return attached.every((i) => localSelected[i.value]);
  }, [attached, localSelected]);

  const toggleAll = (checked: boolean) => {
    const next: Record<string, boolean> = {};
    if (checked) {
      attached.forEach((i) => (next[i.value] = true));
    }
    setLocalSelected(next);
  };

  const toggleOne = (value: string, checked: boolean) => {
    setLocalSelected((prev) => ({ ...prev, [value]: checked }));
  };

  const onValidator = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const selectedIds = attached
      .filter((i) => localSelected[i.value])
      .map((i) => i.value);
    setSelectedAttached(selectedIds);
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
      <div className="input-border border-b px-[18px] pb-3 text-sm font-medium text-[#787580]">
        Rechercher
      </div>
      <div className="h-max max-h-[200px] overflow-y-auto px-[10px]">
        <Check title="Tout" checked={allSelected} onCheckedChange={toggleAll} />
        {attached.map((item) => (
          <Check
            key={item.value}
            title={item.name}
            icon={"/assets/group-user-icon.svg#id"}
            checked={!!localSelected[item.value]}
            onCheckedChange={(c) => toggleOne(item.value, c)}
          />
        ))}
      </div>

      <div className="pl-[18px] pr-[26px]">
        <CommonButton
          type="button"
          className="mt-[15px] w-full px-[10px]"
          onClick={onValidator}
        >
          <span className="text-base">Valider</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default SelectAttached;
