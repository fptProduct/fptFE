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
  initialUrl?: string;
  editingIndex?: number;
  onBackToCard?: () => void;
  onBackToRoot?: () => void;
  onWidgetAdded?: (widget: {
    icon: string;
    name: string;
    image: string;
    url: string;
  }) => void;
  onDeleteSocialNetwork?: (index: number) => void;
  isEditMode?: boolean;
}

const InformationSocialPopup = ({
  selectedSocialMedia,
  initialUrl,
  editingIndex,
  onBackToCard,
  onBackToRoot,
  onWidgetAdded,
  onDeleteSocialNetwork,
  isEditMode = false,
}: AddSocialProps) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<AddSocialFormValues>({
    resolver: zodResolver(createAddSocialSchema(selectedSocialMedia?.name)),
    defaultValues: {
      url: initialUrl || "",
      name: selectedSocialMedia?.name || "",
    },
  });
  const [isClosing, setIsClosing] = useState(false);

  // Get placeholder based on selected social media
  const getPlaceholder = () => {
    if (selectedSocialMedia?.name === "WhatsApp") {
      return "+84912345678";
    }
    if (selectedSocialMedia?.name === "Téléphone") {
      return "++84912345678";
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

  const handleDelete = () => {
    if (editingIndex !== undefined && onDeleteSocialNetwork) {
      onDeleteSocialNetwork(editingIndex);
      onBackToRoot?.();
    }
  };

  const onSubmit = (data: AddSocialFormValues) => {
    if (selectedSocialMedia && onWidgetAdded) {
      const widgetData = {
        icon: selectedSocialMedia.icon,
        name: selectedSocialMedia.name,
        image: selectedSocialMedia.image || "",
        url: data.url,
      };
      onWidgetAdded(widgetData);
      // Close the popup after adding the social network
      setTimeout(() => {
        onBackToRoot?.();
      }, 1000);
    }
  };

  if (!selectedSocialMedia) return null;

  return (
    <>
      <div className="fixed inset-0 z-[60] flex items-center justify-center">
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={handleClose}
        />

        <div
          className={cn(
            "input-border background-calendar relative w-full max-w-[400px] rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter transition-opacity duration-500 ease-in-out",
            isClosing ? "pointer-events-none opacity-0" : "opacity-100",
          )}
        >
          <div className="flex items-center justify-between">
            <button
              className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
              onClick={onBackToCard}
            >
              <AppIcon
                src="/assets/chevron-left.svg#id"
                width={6}
                height={14}
              />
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
            className="mb-3 w-full"
            onClick={handleSubmit(onSubmit)}
            type="button"
          >
            <span className="text-base font-normal">Ajouter</span>
          </CommonButton>

          {isEditMode && (
            <CommonButton
              variant="quaternary"
              className="w-full"
              onClick={handleDelete}
              type="button"
            >
              <div className="text-lavenderGray">
                <AppIcon
                  src="/assets/delete-icon.svg#id"
                  width={18}
                  height={18}
                />
              </div>
              <span className="text-quaternary text-base font-normal">
                Supprimer
              </span>
            </CommonButton>
          )}
        </div>
      </div>
    </>
  );
};

export default InformationSocialPopup;
