import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

import {
  type AddSocialFormValues,
  createAddSocialSchema,
} from "./validate-input";

interface AddSocialProps {
  selectedSocialMedia?: { icon: string; name: string } | null;
  onBackToCard?: () => void;
  onBackToRoot?: () => void;
  onWidgetAdded?: (widget: { icon: string; name: string; url: string }) => void;
}

const AddSocial = ({
  selectedSocialMedia,
  onBackToCard,
  onBackToRoot,
  onWidgetAdded,
}: AddSocialProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AddSocialFormValues>({
    resolver: zodResolver(createAddSocialSchema(selectedSocialMedia?.name)),
    defaultValues: {
      url: "",
    },
  });
  const [isClosing, setIsClosing] = useState(false);

  // Get placeholder based on selected social media
  const getPlaceholder = () => {
    if (selectedSocialMedia?.name === "WhatsApp") {
      return "+84 912 345 678";
    }
    if (selectedSocialMedia?.name === "Téléphone") {
      return "+84 912 345 678";
    }
    // Default placeholder for other social media
    return "https://linkedin.com/in/username";
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onBackToRoot?.();
    }, 300);
  };

  const onSubmit = (data: AddSocialFormValues) => {
    if (selectedSocialMedia && onWidgetAdded) {
      onWidgetAdded({
        icon: selectedSocialMedia.icon,
        name: selectedSocialMedia.name,
        url: data.url,
      });
      onBackToRoot?.();
    }
  };

  return (
    <div
      className={cn(
        "input-border background-calendar rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter transition-opacity duration-500 ease-in-out",
        isClosing ? "pointer-events-none opacity-0" : "opacity-100",
      )}
    >
      <div className="flex items-center justify-between">
        <button
          className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
          onClick={onBackToCard}
        >
          <AppIcon src="/assets/chevron-left.svg" width={6} height={14} />
        </button>
        <p className="text-base font-medium leading-[100%]">
          {selectedSocialMedia?.name || "Social Media"}
        </p>
        <button
          className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          onClick={handleClose}
        >
          <AppIcon src="/assets/Close.svg" width={18} height={18} />
        </button>
      </div>

      <div className="my-[25px] w-full space-y-1">
        <BaseLabel title="Lien" />
        <Controller
          control={control}
          name="url"
          render={({ field }) => (
            <BaseInput
              {...field}
              className="h-[38px]"
              placeholder={getPlaceholder()}
            />
          )}
        />
        {errors.url && (
          <p className="text-sm text-red-500">{errors.url.message}</p>
        )}
      </div>
      <CommonButton
        variant="primary"
        className="w-full"
        onClick={handleSubmit(onSubmit)}
      >
        <span className="text-base font-normal">Ajouter</span>
      </CommonButton>
    </div>
  );
};

export default AddSocial;
