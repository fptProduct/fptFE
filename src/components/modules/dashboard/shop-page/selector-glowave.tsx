import { useState } from "react";

import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";

const users = [
  { id: 1, name: "Alexandre Moinereau" },
  { id: 2, name: "Alexis Boutonnet" },
  { id: 3, name: "Stéphane Miralles" },
];

type SelectorGloWaveProps = {
  onSelectionChange?: (selected: string | null) => void;
};

const SelectorGloWave = ({ onSelectionChange }: SelectorGloWaveProps) => {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string | null>(null);

  const handleValidate = () => {
    setOpen(false);
    onSelectionChange?.(selected);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        asChild
        className="flex items-center justify-between gap-3"
      >
        <div className="card-border-5 select-gradient w-[190px] justify-between rounded-xl px-3 py-2 text-sm font-medium text-white">
          {selected || "Choix de la GloWave"}
          <AppIcon src="/assets/select-icon.svg#id" width={7} height={14} />
        </div>
      </PopoverTrigger>

      <PopoverContent className="background-calendar card-border-3 w-[232px] rounded-2xl p-0 py-[10px] text-white backdrop-blur-[60px] backdrop-filter">
        <div className="flex flex-col gap-2">
          <div className="input-border border-b px-[18px] pb-3 text-sm font-medium text-[#787580]">
            Rechercher
          </div>
          <div className="px-[10px]">
            {users.map((u) => (
              <button
                key={u.id}
                onClick={() => {
                  setSelected(u.name);
                  onSelectionChange?.(u.name);
                }}
                className={cn(
                  "flex w-full items-center gap-[5px] rounded-md p-2 transition-all",
                  selected === u.name && "bg-lavenderGray/10",
                )}
              >
                <div className="text-lavenderGray">
                  <AppIcon
                    src="/assets/user-icon.svg#id"
                    width={14}
                    height={14}
                  />
                </div>
                <span>{u.name}</span>
              </button>
            ))}

            <CommonButton
              variant="primary"
              className="mt-3 w-full"
              onClick={handleValidate}
            >
              Valider
            </CommonButton>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default SelectorGloWave;
