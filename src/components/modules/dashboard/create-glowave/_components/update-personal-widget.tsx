import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useSocialMediaUrl from "@/hooks/use-social-media-url";

import {
  createAddSocialSchema,
  type UpdateWidgetFormValues,
} from "./validate-input";

interface UpdatePersonalWidgetProps {
  widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
  };
  onClose?: () => void;
  onUpdate?: (updatedWidget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
  }) => void;
}

const UpdatePersonalWidget = ({
  widget,
  onClose,
  onUpdate,
}: UpdatePersonalWidgetProps) => {
  const form = useForm<UpdateWidgetFormValues>({
    resolver: zodResolver(createAddSocialSchema(widget.name)),
    defaultValues: {
      name: widget.name,
      url: widget.url,
    },
  });
  const { control, handleSubmit } = form;

  // Manage base URL behavior and placeholder
  const { handleUrlChange, getPlaceholderText } = useSocialMediaUrl({
    selectedSocialMedia: {
      icon: widget.icon,
      name: widget.name,
      image: widget.image,
    },
    initialUrl: widget.url,
    form,
  });

  const onSubmit = (data: UpdateWidgetFormValues) => {
    if (onUpdate) {
      onUpdate({
        icon: widget.icon,
        name: data.name,
        url: data.url,
        image: widget.image,
        _id: widget._id,
      });
      onClose?.();
    }
  };
  return (
    <div className="input-border background-card card-border-3 rounded-xl p-5 backdrop-blur-[60px] backdrop-filter">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          Widget {widget.name}
        </p>
        <button
          className="card-social rounded-[5px] p-[2px] text-gray-400"
          onClick={onClose}
        >
          <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
        </button>
      </div>

      <div className="my-[25px] flex gap-[15px]">
        <div className="card-social shrink-0 cursor-pointer rounded-xl p-[18px] flex-center">
          <img alt={widget.name} src={widget.image} width={44} height={44} />
        </div>
      </div>

      <div className="w-full space-y-1">
        <BaseLabel title="Titre du widget" />
        <Controller
          control={control}
          name="name"
          render={({ field, fieldState: { error } }) => (
            <BaseInput
              {...field}
              className="h-[38px]"
              placeholder="Votre titre du widget"
              error={error?.message}
            />
          )}
        />
      </div>

      <div className="mt-3 w-full space-y-1">
        <BaseLabel title="Url du widget" />
        <Controller
          control={control}
          name="url"
          render={({ field, fieldState: { error } }) => (
            <BaseInput
              {...field}
              onChange={handleUrlChange()}
              className="h-[38px]"
              placeholder={getPlaceholderText(widget.name)}
              error={error?.message}
            />
          )}
        />
      </div>

      <CommonButton
        variant="primary"
        className="mt-[25px] w-full"
        onClick={handleSubmit(onSubmit)}
      >
        <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
        <span>Enregistrer</span>
      </CommonButton>
    </div>
  );
};

export default UpdatePersonalWidget;
