import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import {
  createUpdateWidgetSchema,
  type UpdateWidgetFormValues,
} from "./validate-input";

interface UpdatePersonalWidgetProps {
  widget: {
    icon: string;
    name: string;
    url: string;
  };
  onClose?: () => void;
  onUpdate?: (updatedWidget: {
    icon: string;
    name: string;
    url: string;
  }) => void;
}

const UpdatePersonalWidget = ({
  widget,
  onClose,
  onUpdate,
}: UpdatePersonalWidgetProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<UpdateWidgetFormValues>({
    resolver: zodResolver(createUpdateWidgetSchema(widget.name)),
    defaultValues: {
      name: widget.name,
      url: widget.url,
    },
  });

  const onSubmit = (data: UpdateWidgetFormValues) => {
    if (onUpdate) {
      onUpdate({
        icon: widget.icon,
        name: data.name,
        url: data.url,
      });
      onClose?.();
    }
  };
  return (
    <div className="input-border background-calendar rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          Widget {widget.name}
        </p>
        <button
          className="card-social rounded-[5px] p-[2px] text-gray-400"
          onClick={onClose}
        >
          <AppIcon src="/assets/Close.svg" width={18} height={18} />
        </button>
      </div>

      <div className="my-[25px] flex gap-[15px]">
        <div className="card-social shrink-0 cursor-pointer rounded-xl p-[18px] flex-center">
          <AppIcon src={widget.icon} width={44} height={44} />
        </div>
      </div>

      <div className="w-full space-y-1">
        <BaseLabel title="Titre du widget" />
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <BaseInput
              {...field}
              className="h-[38px]"
              placeholder="Votre titre du widget"
            />
          )}
        />
        {errors.name && (
          <p className="text-sm text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div className="mt-3 w-full space-y-1">
        <BaseLabel title="Url du widget" />
        <Controller
          control={control}
          name="url"
          render={({ field }) => (
            <BaseInput
              {...field}
              className="h-[38px]"
              placeholder="https://www.domaine.com"
            />
          )}
        />
        {errors.url && (
          <p className="text-sm text-red-500">{errors.url.message}</p>
        )}
      </div>

      <CommonButton
        variant="primary"
        className="mt-[25px] w-full"
        onClick={handleSubmit(onSubmit)}
      >
        <AppIcon src="/assets/plus-icon.svg" width={12} height={12} />
        <span>Enregistrer</span>
      </CommonButton>
    </div>
  );
};

export default UpdatePersonalWidget;
