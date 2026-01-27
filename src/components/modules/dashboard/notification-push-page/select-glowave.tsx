import { useEffect, useMemo, useRef, useState } from "react";

import CommonButton from "@/components/common/button";

import useClickOutside from "@/hooks/use-click-outside";
import { cn } from "@/lib/utils";
import { GlowaveWithTemplate } from "@/services/glowave/types";

import Check from "../notification-push-page/check";

interface SelectGlowaveProps {
  className?: string;
  onClose: () => void;
  attached: GlowaveWithTemplate[];
  initialSelectedIds: string[];
  isOpen: boolean;
  setSelectedAttached: React.Dispatch<React.SetStateAction<string[]>>;
}
const SelectGlowave = ({
  className = "",
  onClose,
  attached,
  initialSelectedIds,
  isOpen,
  setSelectedAttached,
}: SelectGlowaveProps) => {
  const dropdownRef = useRef<HTMLDivElement>(null);

  useClickOutside(dropdownRef, onClose);

  const [localSelected, setLocalSelected] = useState<Record<string, boolean>>(
    {},
  );
  const [search, setSearch] = useState("");

  const filteredAttached = useMemo(() => {
    if (!search.trim()) return attached;

    const keyword = search.toLowerCase();

    return attached
      .map((group) => {
        // Template có children
        if (group.type === "template" && group.glowaves?.length) {
          const groupMatches = group.name.toLowerCase().includes(keyword);
          const filteredChildren = group.glowaves.filter((child) =>
            child.name.toLowerCase().includes(keyword),
          );

          // If the template name matches, return the group with all its children unfiltered
          if (groupMatches) return group;

          // If only child items match, return the group with filtered children
          if (filteredChildren.length) {
            return { ...group, glowaves: filteredChildren };
          }

          return null;
        }

        // Glowave đơn
        if (group.name.toLowerCase().includes(keyword)) {
          return group;
        }

        return null;
      })
      .filter(Boolean) as GlowaveWithTemplate[];
  }, [attached, search]);

  // Re-init local selection from parent each time dropdown opens
  useEffect(() => {
    if (!isOpen) return;
    const next: Record<string, boolean> = {};
    initialSelectedIds.forEach((id) => (next[id] = true));
    setLocalSelected(next);
  }, [isOpen, initialSelectedIds]);

  const allSelectableIds = useMemo(() => {
    const ids: string[] = [];
    attached.forEach((group) => {
      if (group.glowaves && group.glowaves.length > 0) {
        group.glowaves.forEach((child) => ids.push(child.id));
      } else {
        ids.push(group.id);
      }
    });
    return ids;
  }, [attached]);

  const allSelected = useMemo(() => {
    if (!allSelectableIds.length) return false;
    return allSelectableIds.every((id) => localSelected[id]);
  }, [allSelectableIds, localSelected]);

  const toggleAll = (checked: boolean) => {
    const next: Record<string, boolean> = {};
    if (checked) {
      allSelectableIds.forEach((id) => (next[id] = true));
    }
    setLocalSelected(next);
  };

  const toggleOne = (value: string, checked: boolean) => {
    setLocalSelected((prev) => ({ ...prev, [value]: checked }));
  };

  const onValidator = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    const selectedIds = allSelectableIds.filter((id) => localSelected[id]);
    setSelectedAttached(selectedIds);
    onClose?.();
  };

  return (
    <div
      ref={dropdownRef}
      className={cn(
        "input-gradient filter-blur w-full rounded-xl py-[10px]",
        className,
      )}
    >
      <div className="input-border border-b px-[18px] pb-3">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher"
          className="w-full bg-transparent text-sm font-medium text-white outline-none placeholder:text-[#787580]"
        />
      </div>
      <div className="h-max max-h-[200px] overflow-y-auto px-[10px]">
        <Check title="Tout" checked={allSelected} onCheckedChange={toggleAll} />
        {filteredAttached.map((group) => (
          <div key={group.id}>
            {group.type === "template" ? (
              <>
                <Check
                  title={group.name}
                  icon="/assets/group-user-icon.svg#id"
                  // NOTE: `.every()` returns true on empty arrays, which incorrectly marks the checkbox as checked.
                  checked={
                    !!group.glowaves?.length &&
                    group.glowaves.every((child) => localSelected[child.id])
                  }
                  onCheckedChange={(c) => {
                    group.glowaves?.forEach((child) => toggleOne(child.id, c));
                  }}
                />
                <div className="pl-[17px]">
                  {group.glowaves?.map((child) => (
                    <Check
                      key={child.id}
                      title={child.name}
                      icon="/assets/user-color-icon.svg"
                      checked={!!localSelected[child.id]}
                      onCheckedChange={(c) => toggleOne(child.id, c)}
                    />
                  ))}
                </div>
              </>
            ) : (
              <Check
                title={group.name}
                icon="/assets/user-color-icon.svg"
                checked={!!localSelected[group.id]}
                onCheckedChange={(c) => toggleOne(group.id, c)}
              />
            )}
          </div>
        ))}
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

export default SelectGlowave;
