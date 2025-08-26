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
  selectedSocialMedia?: { icon: string; name: string; image: string } | null;
  onBackToRoot?: () => void;
  onWidgetAdded?: (widget: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }) => void;
}

const AddSocial = ({
  selectedSocialMedia,
  onBackToRoot,
  onWidgetAdded,
}: AddSocialProps) => {
  const { control, handleSubmit } = useForm<AddSocialFormValues>({
    resolver: zodResolver(createAddSocialSchema(selectedSocialMedia?.name)),
    defaultValues: {
      name: selectedSocialMedia?.name || "",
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
    if (selectedSocialMedia?.name === "Mail") {
      return "email@example.com";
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
        image: selectedSocialMedia.image || "",
        url: data.url,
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

      <div className="my-[25px] flex gap-[15px]">
        <div className="card-social shrink-0 cursor-pointer rounded-xl p-[18px] flex-center">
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
              placeholder={getPlaceholder()}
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
