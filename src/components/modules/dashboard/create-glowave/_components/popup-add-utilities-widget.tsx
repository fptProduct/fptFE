import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import SocialMediaItem from "@/components/app/popup-gen-me/components/social-media-item";
import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";
import { Icon } from "@/services/icon/types";
import { searchItems } from "@/utils/filter-search";

interface PopupAddUtilitiesWidgetProps {
  onClose: () => void;
  onSocialMediaSelect?: (social: {
    icon: string;
    name: string;
    image: string;
  }) => void;
  icons: Icon[];
}

const PopupAddUtilitiesWidget = ({
  onClose,
  onSocialMediaSelect,
  icons,
}: PopupAddUtilitiesWidgetProps) => {
  const { control } = useForm();
  const [selected, setSelected] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const handleSelect = (itemName: string) => {
    setSelected(itemName);
    if (onSocialMediaSelect) {
      const selectedItem = icons.find((item) => item.name === itemName);
      if (selectedItem) {
        // Map API icon to the shape expected by parent
        onSocialMediaSelect({
          icon: selectedItem._id,
          name: selectedItem.name,
          image: selectedItem.image,
        });
        onClose();
      }
    }
  };

  const filteredItems = searchItems(icons, search);
  return (
    <div className="background-card card-border-3 rounded-xl p-6 backdrop-blur-[60px] backdrop-filter">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          Ajouter vos widgets
        </p>
        <button
          className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          onClick={onClose}
        >
          <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
        </button>
      </div>
      <div className="my-[25px] w-full">
        <Controller
          control={control}
          name="search"
          render={({ field }) => (
            <BaseInput
              {...field}
              onChange={(e) => {
                field.onChange(e);
                setSearch(e.target.value);
              }}
              className="h-[38px]"
              placeholder="Rechercher"
              icon={
                <AppIcon src="/assets/search-icon.svg" width={18} height={18} />
              }
            />
          )}
        />
      </div>
      <p className="text-base font-medium leading-[100%]">Widget prédéfini</p>
      <div className="no-scrollbar mt-4 max-h-[400px] overflow-y-auto pr-2">
        <div className="grid-col-1 grid gap-x-12 sm:grid-cols-2">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              onClick={() => handleSelect(item.name)}
              className="card-border-2 group mb-3 cursor-pointer rounded-xl py-1 pl-1 pr-2 hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[15px]">
                  <SocialMediaItem
                    icon={item.image}
                    className={cn(
                      "card-social h-20 w-20 shrink-0 cursor-pointer text-lavenderGray transition-all duration-200",
                      selected === item.name,
                    )}
                  />
                  <span className="mt-[5px] text-base font-medium text-white">
                    {item.name}
                  </span>
                </div>
                <span className="rounded-lg p-2 text-sm text-lightPurple transition-colors duration-200 group-hover:bg-white/10">
                  Ajouter
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopupAddUtilitiesWidget;
