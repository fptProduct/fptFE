import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";

const PopupIcon = () => {
  const { control } = useForm();
  return (
    <div className="background-card filter-blur rounded-xl p-6 backdrop-filter">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          Ajouter vos widgets
        </p>
        <button
          className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          // onClick={onClose}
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
              className="h-[38px]"
              placeholder="Rechercher"
              icon={
                <AppIcon
                  src="/assets/search-icon.svg#id"
                  width={18}
                  height={18}
                />
              }
            />
          )}
        />
      </div>
    </div>
  );
};

export default PopupIcon;
