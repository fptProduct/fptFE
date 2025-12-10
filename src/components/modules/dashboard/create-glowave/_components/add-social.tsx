import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useSocialMediaUrl from "@/hooks/use-social-media-url";
import { cn } from "@/lib/utils";

import { type WidgetItem } from "./types";
import {
  type AddSocialFormValues,
  createAddSocialSchema,
} from "./validate-input";

interface AddSocialProps {
  selectedSocialMedia?: {
    icon: string;
    name: string;
    image: string;
  } | null;
  onBackToRoot?: () => void;
  onBackToCard?: () => void;
  onWidgetAdded?: (widget: WidgetItem) => void;
}

const AddSocial = ({
  selectedSocialMedia,
  onBackToRoot,
  onBackToCard,
  onWidgetAdded,
}: AddSocialProps) => {
  const form = useForm<AddSocialFormValues>({
    resolver: zodResolver(createAddSocialSchema(selectedSocialMedia?.name)),
    defaultValues: {
      name: selectedSocialMedia?.name || "",
      url: "",
    },
  });

  const { control, handleSubmit } = form;
  const [isClosing, setIsClosing] = useState(false);

  // Use the custom hook for URL handling
  const { handleUrlChange, getPlaceholderText } = useSocialMediaUrl({
    selectedSocialMedia,
    initialUrl: "",
    form,
    isMultiple: false,
  });

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onBackToRoot?.();
    }, 300);
  };

  const onSubmit = (data: AddSocialFormValues) => {
    if (selectedSocialMedia && onWidgetAdded) {
      onWidgetAdded({
        nameIcon: selectedSocialMedia.name,
        icon: selectedSocialMedia.icon,
        name: data.name,
        image: selectedSocialMedia.image || "",
        url: data.url,
        _id: undefined,
      });
      onBackToRoot?.();
    }
  };

  return (
    <div
      className={cn(
        "input-border background-calendar mb-16 rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter transition-opacity duration-500 ease-in-out sm:mb-0",
        isClosing ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <div className="flex items-center justify-between">
        <button
          type="button"
          className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
          onClick={onBackToCard}
        >
          <AppIcon src="/assets/chevron-left.svg#id" width={6} height={14} />
        </button>
        <p className="text-base font-medium leading-[100%]">
          {selectedSocialMedia?.name || "Social Media"}
        </p>
        <button
          className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          onClick={handleClose}
        >
          <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
        </button>
      </div>

      <div className="my-[25px] flex gap-[15px]">
        <div className="card-social shrink-0 rounded-xl p-[18px] flex-center">
          <img
            alt={selectedSocialMedia?.name || ""}
            src={selectedSocialMedia?.image || ""}
            width={44}
            height={44}
          />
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
              className="h-[38px]"
              placeholder={getPlaceholderText()}
              onChange={handleUrlChange()}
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
        <span className="text-base font-normal">Ajouter</span>
      </CommonButton>
    </div>
  );
};

export default AddSocial;
