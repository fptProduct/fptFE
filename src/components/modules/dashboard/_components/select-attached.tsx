import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

import Check from "../notification-push-page/check";

interface SelectAttachedProps {
  className?: string;
  onClose?: () => void;
  attached: { name: string }[];
}
const SelectAttached = ({
  className = "",
  onClose,
  attached,
}: SelectAttachedProps) => {
  return (
    <div
      className={cn(
        "input-gradient filter-blur w-[232px] rounded-xl py-[10px]",
        className,
      )}
    >
      <div className="input-border border-b px-[18px] pb-3 text-sm font-medium text-[#787580]">
        Rechercher
      </div>
      <div className="px-[10px]">
        <Check title="Tout" />
        {attached.map((item) => (
          <Check
            key={item.name}
            title={item.name}
            icon={"/assets/group-user-icon.svg#id"}
          />
        ))}

        <CommonButton
          type="button"
          className="mt-5 w-full"
          onClick={(e) => {
            e.stopPropagation();
            onClose?.();
          }}
        >
          <span className="text-base">Valider</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default SelectAttached;
