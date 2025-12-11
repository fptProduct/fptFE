import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useLockScroll from "@/hooks/use-lock-scroll";
import SvgIcon from "@/services/app/svg-icons";
import { Icon } from "@/services/icon/types";

import CreateIcon from "./create-icon";
import { type WidgetItem } from "./types";
import {
  PersonalWidgetFormValues,
  personalWidgetSchema,
} from "./validate-input";

interface PersonalWidgetProps {
  selectedSocialMedia?: { icon: string; name: string } | null;
  customIcons?: Icon[];
  onBackToCard?: () => void;
  onBackToRoot?: () => void;
  onWidgetAdded?: (widget: WidgetItem) => void;
}

const PersonalWidget = ({
  selectedSocialMedia,
  customIcons = [],
  onBackToCard,
  onBackToRoot,
  onWidgetAdded,
}: PersonalWidgetProps) => {
  const [showCreateIcon, setShowCreateIcon] = useState(false);
  const [selectedIconId, setSelectedIconId] = useState<string>("");
  const [selectedIconImage, setSelectedIconImage] = useState<string>(
    selectedSocialMedia?.icon || "",
  );

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalWidgetFormValues>({
    resolver: zodResolver(personalWidgetSchema),
    defaultValues: {
      title: "",
      url: "",
    },
  });

  const onSubmit = (data: PersonalWidgetFormValues) => {
    const widgetData = {
      icon: selectedIconId,
      name: data.title,
      url: data.url,
      image: selectedIconImage,
      _id: undefined,
      nameIcon: selectedSocialMedia?.name || "",
    };

    // Call onWidgetAdded with the widget data
    onWidgetAdded?.(widgetData);

    // Navigate back to root after adding widget
    onBackToRoot?.();
  };

  const handleCreateIcon = () => {
    setShowCreateIcon(true);
  };

  const handleCloseCreateIcon = () => {
    setShowCreateIcon(false);
  };

  const handleIconSelect = (payload: { id: string; image: string }) => {
    setSelectedIconId(payload.id);
    setSelectedIconImage(payload.image);
    setShowCreateIcon(false);
  };

  // Set first icon as default if no selected icon provided
  useEffect(() => {
    if (!selectedSocialMedia?.icon && customIcons.length > 0) {
      setSelectedIconId(customIcons[0]._id);
      setSelectedIconImage(customIcons[0].image);
    }
  }, [selectedSocialMedia?.icon, customIcons]);

  useLockScroll(showCreateIcon);

  return (
    <>
      <div className="input-border background-calendar rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter">
        <div className="flex items-center justify-between">
          <button
            className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
            onClick={onBackToCard}
          >
            <AppIcon src="/assets/chevron-left.svg#id" width={6} height={14} />
          </button>
          <p className="text-base font-medium leading-[100%]">
            Widget personnalisé
          </p>
          <button
            className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
            onClick={onBackToRoot}
          >
            <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
          </button>
        </div>
        <div className="my-[25px] flex gap-[15px]">
          {/* icon displayed in widget */}
          <div
            className="card-social h-20 w-20 shrink-0 cursor-pointer rounded-xl p-[18px] text-lavenderGray flex-center"
            onClick={handleCreateIcon}
          >
            <SvgIcon
              alt={selectedSocialMedia?.name}
              url={selectedIconImage}
              width="44"
              height="44"
            />
          </div>
          <div className="flex items-end">
            <CommonButton variant="secondary" onClick={handleCreateIcon}>
              <div className="flex items-center gap-1 text-lavenderGray">
                <AppIcon
                  src="/assets/pencil-icon.svg#id"
                  width={18}
                  height={18}
                />
                <span>Modifier l’icône</span>
              </div>
            </CommonButton>
          </div>
        </div>
        <div className="w-full space-y-1">
          <BaseLabel title="Titre du widget" />
          <Controller
            control={control}
            name="title"
            render={({ field }) => (
              <BaseInput
                {...field}
                className="h-[38px]"
                placeholder="Votre titre du widget"
                error={errors.title?.message}
              />
            )}
          />

          <div className="mt-3 space-y-1">
            <BaseLabel title="Url du widget" />
            <Controller
              control={control}
              name="url"
              render={({ field }) => (
                <BaseInput
                  {...field}
                  className="h-[38px]"
                  placeholder="https://www.domaine.com"
                  error={errors.url?.message}
                />
              )}
            />
          </div>
        </div>
        <CommonButton
          variant="secondary"
          className="mt-[25px] w-full"
          onClick={handleSubmit(onSubmit)}
        >
          <div className="flex items-center gap-1 text-lavenderGray">
            <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
            <span>Ajouter votre widget</span>
          </div>
        </CommonButton>
      </div>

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
    </>
  );
};

export default PersonalWidget;
