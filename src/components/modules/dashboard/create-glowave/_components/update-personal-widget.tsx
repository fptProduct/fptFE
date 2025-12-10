import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useLockScroll from "@/hooks/use-lock-scroll";
import useSocialMediaUrl from "@/hooks/use-social-media-url";
import { cn } from "@/lib/utils";
import SvgIcon from "@/services/app/svg-icons";
import { Icon } from "@/services/icon/types";

import CreateIcon from "./create-icon";
import { type WidgetItem } from "./types";
import {
  createAddSocialSchema,
  type UpdateWidgetFormValues,
} from "./validate-input";

interface UpdatePersonalWidgetProps {
  widget: WidgetItem;
  customIcons?: Icon[];
  onClose?: () => void;
  onUpdate?: (updatedWidget: WidgetItem) => void;
}

const UpdatePersonalWidget = ({
  widget,
  customIcons = [],
  onClose,
  onUpdate,
}: UpdatePersonalWidgetProps) => {
  const [isCustomIcon, setIsCustomIcon] = useState(false);
  const [showCreateIcon, setShowCreateIcon] = useState(false);
  const [selectedIconId, setSelectedIconId] = useState<string>(widget.icon);
  const [selectedIconImage, setSelectedIconImage] = useState<string>(
    widget.image,
  );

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

  // Check if current widget uses custom icon
  useEffect(() => {
    const isCustom = customIcons.some((icon: Icon) => icon._id === widget.icon);
    setIsCustomIcon(isCustom);
  }, [widget.icon, customIcons]);

  const handleCreateIcon = () => {
    setShowCreateIcon(true);
  };

  const handleCloseCreateIcon = () => {
    setShowCreateIcon(false);
  };

  const handleIconSelect = (payload: {
    id: string;
    image: string;
    name: string;
  }) => {
    setSelectedIconId(payload.id);
    setSelectedIconImage(payload.image);
    setShowCreateIcon(false);
  };

  const onSubmit = (data: UpdateWidgetFormValues) => {
    if (onUpdate) {
      onUpdate({
        icon: selectedIconId,
        name: data.name,
        url: data.url,
        image: selectedIconImage,
        _id: widget._id,
        nameIcon: widget.nameIcon,
      });
      onClose?.();
    }
  };

  useLockScroll(showCreateIcon);

  return (
    <div className="input-border background-card card-border-3 rounded-xl p-5 backdrop-blur-[60px] backdrop-filter">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          {widget.nameIcon || "Widget personnalisé"}
        </p>
        <button
          className="card-social rounded-[5px] p-[2px] text-gray-400"
          onClick={onClose}
        >
          <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
        </button>
      </div>

      <div className="my-[25px] flex gap-[15px]">
        <div
          className={cn(
            "card-social h-20 w-20 shrink-0 rounded-xl text-lavenderGray flex-center",
            isCustomIcon && "cursor-pointer",
          )}
          {...(isCustomIcon ? { onClick: handleCreateIcon } : {})}
        >
          <SvgIcon
            alt={widget.name}
            url={selectedIconImage}
            width="44"
            height="44"
          />
        </div>
        {isCustomIcon && (
          <div className="flex items-end">
            <CommonButton variant="secondary" onClick={handleCreateIcon}>
              <div className="flex items-center gap-1 text-lavenderGray">
                <AppIcon
                  src="/assets/pencil-icon.svg#id"
                  width={18}
                  height={18}
                />
                <span>Modifier l'icône</span>
              </div>
            </CommonButton>
          </div>
        )}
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
        {/* <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} /> */}
        <span>Enregistrer</span>
      </CommonButton>

      {/* Create Icon Popup */}
      {showCreateIcon && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="relative z-10">
            <div className="background-card card-border-3 rounded-xl p-5 backdrop-blur-[60px] backdrop-filter">
              <CreateIcon
                onClose={handleCloseCreateIcon}
                onIconSelect={handleIconSelect}
                customIcons={customIcons}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdatePersonalWidget;
