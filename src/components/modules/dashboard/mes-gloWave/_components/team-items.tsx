import { useState } from "react";

import CardNotification from "@/components/common/card-notification";
import SelectsDropdown, {
  MenuItem,
} from "@/components/common/selects-dropdown";

import Cheveron from "@/assets/chevron-icon.svg";
import Delete from "@/assets/Delete.svg";
import Dulicate from "@/assets/Dulicate.svg";
import Pen from "@/assets/pen-icon.svg";
import Save from "@/assets/save.svg";
import { cn } from "@/lib/utils";

import InputCheckbox from "../../_components/input-checkbox";
import Tag from "../../notifications-page/tag";

export interface TeamCardProps {
  name: string;
  count: number;
  id: string;
}

const TeamCard = ({ name, count, id }: TeamCardProps) => {
  const [isChecked, setIsChecked] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const menuItems: MenuItem[] = [
    {
      label: "Modifier",
      icon: Pen,
      to: "#",
      onClick: () => console.log("Modifier clicked"),
    },
    {
      label: "Dupliquer",
      icon: Dulicate,
      to: "#",
      onClick: () => console.log("Dupliquer clicked"),
    },
    {
      label: "Supprimer",
      icon: Delete,
      to: "#",
      onClick: () => console.log("Supprimer clicked"),
    },
  ];

  return (
    <CardNotification shadow>
      <div className="flex flex-col gap-1">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-medium text-white">{name}</h3>
          </div>

          <div className="absolute right-2 top-2 md:right-4 md:top-4">
            <InputCheckbox
              checked={isChecked}
              onChange={setIsChecked}
              size="md"
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Tag quantity={count} />
          <button className="flex items-center gap-2 text-sm text-lavenderGray">
            {id}
            <img src={Save} alt="Save" className="size-3" />
          </button>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="mt-2 flex w-full items-center justify-between rounded-[12px] bg-lightGray/30 px-4 py-2 text-sm text-white backdrop-blur-md transition-colors"
          >
            Sélectionner
            <img
              src={Cheveron}
              alt=""
              className={cn(
                "size-4 transition-transform duration-200 md:size-4",
                isDropdownOpen && "rotate-90",
              )}
            />
          </button>

          <SelectsDropdown
            isOpen={isDropdownOpen}
            onClose={() => setIsDropdownOpen(false)}
            buttonLabel="Sélectionner"
            items={menuItems}
          />
        </div>
      </div>
    </CardNotification>
  );
};

export default TeamCard;
