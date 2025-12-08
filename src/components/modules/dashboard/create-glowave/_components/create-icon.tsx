import { useState } from "react";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";
import SvgIcon from "@/services/app/svg-icons";
import { Icon } from "@/services/icon/types";
import { searchItems } from "@/utils/filter-search";
interface CreateIconProps {
  onClose?: () => void;
  onIconSelect?: (payload: { id: string; image: string; name: string }) => void;
  customIcons?: Icon[];
}

const CreateIcon = ({
  onClose,
  onIconSelect,
  customIcons = [],
}: CreateIconProps) => {
  const handleIconClick = (payload: {
    id: string;
    image: string;
    name: string;
  }) => {
    onIconSelect?.(payload);
  };

  const [search, setSearch] = useState("");

  // Convert custom icons to the format needed for search and selection
  const allIcons = customIcons.map((icon) => ({
    id: icon._id,
    icon: icon.image,
    name: icon.name,
  }));

  const filteredItems = searchItems(allIcons, search);

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          Ajouter une icône
        </p>
        <button
          className="card-social rounded-[5px] p-[2px] text-gray-400"
          onClick={onClose}
        >
          <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
        </button>
      </div>

      <div className="my-[25px] w-full">
        <BaseInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-[38px]"
          placeholder="Rechercher"
          icon={
            <AppIcon src="/assets/search-icon.svg#id" width={18} height={18} />
          }
        />
      </div>

      <div className="no-scrollbar mt-4 max-h-[400px] overflow-y-auto">
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              onClick={() =>
                handleIconClick({
                  id: item.id,
                  image: item.icon,
                  name: item.name,
                })
              }
              className={cn(
                "card-social flex h-20 w-20 cursor-pointer items-center justify-center rounded-xl text-lavenderGray transition-all duration-300 ease-in-out hover:border-blueViolet",
              )}
            >
              <SvgIcon alt={item.name} url={item.icon} width="32" height="32" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreateIcon;
