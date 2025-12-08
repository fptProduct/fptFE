import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import useHandleError from "@/hooks/use-handle-error";
import useLockScroll from "@/hooks/use-lock-scroll";
import SvgIcon from "@/services/app/svg-icons";
import { IconActions } from "@/services/icon/actions";
import { Icon } from "@/services/icon/types";

import CreateIcon from "./create-icon";
import { type WidgetItem } from "./types";
import {
  PersonalWidgetFormValues,
  personalWidgetSchema,
} from "./validate-input";

interface PersonalWidgetProps {
  selectedSocialMedia?: { icon: string; name: string } | null;
  onBackToCard?: () => void;
  onBackToRoot?: () => void;
  onWidgetAdded?: (widget: WidgetItem) => void;
}

const PersonalWidget = ({
  selectedSocialMedia,
  onBackToCard,
  onBackToRoot,
  onWidgetAdded,
}: PersonalWidgetProps) => {
  const [showCreateIcon, setShowCreateIcon] = useState(false);
  const [customIcons, setCustomIcons] = useState<Icon[]>([]);
  const [selectedIconId, setSelectedIconId] = useState<string>("");
  const [selectedIconImage, setSelectedIconImage] = useState<string>(
    selectedSocialMedia?.icon || "",
  );
  const handleError = useHandleError();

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

  // Fetch custom icons on mount
  useEffect(() => {
    const fetchCustomIcons = async () => {
      try {
        const res = await IconActions.GetListIcon(false);
        setCustomIcons(res.payload);

        // Set first icon as default if no selected icon provided
        if (!selectedSocialMedia?.icon && res.payload.length > 0) {
          setSelectedIconId(res.payload[0]._id);
          setSelectedIconImage(res.payload[0].image);
        }
      } catch (error: any) {
        handleError(error);
      }
    };

    fetchCustomIcons();
  }, [selectedSocialMedia?.icon]);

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
          <div className="card-social h-20 w-20 shrink-0 rounded-xl p-[18px] text-lavenderGray flex-center">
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
                <span>Créer votre widget</span>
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
