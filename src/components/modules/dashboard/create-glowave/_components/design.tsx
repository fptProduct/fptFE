import { useCallback, useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import LimitPopup from "@/components/common/limit-popup";

import Iphone from "@/assets/iphone.svg";
import LockIcon from "@/assets/lock-red.svg";
import Pen from "@/assets/pen-icon.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import { useMembershipStore } from "@/services/membership/stores";
import { useFieldDisabled } from "@/utils/disable-lock-role";
import {
  loadSavedManifest,
  updateManifestWithIcon,
} from "@/utils/updateManifest";

import SelectColor from "./select-color";
import SelectPicture from "./select-picture";

interface DesignProps {
  avatarPwa: string;
  profileMode?: "glowave" | "model";
  selectedBgColor: string;
  onBgColorChange: (color: string) => void;
  onWidgetBgColorChange?: (color: string) => void;
  onIconColorChange?: (color: string) => void;
  selectedWidgetBgColor: string;
  selectedIconColor: string;
  onAppNameChange?: (name: string) => void;
  onFileChange: (file: File) => Promise<string | undefined>;
  isUploadingPWA: boolean;
  // Lock state props
  lockStates?: {
    color: boolean;
    title: boolean;
    preview: boolean;
  };
  onLockToggle?: (field: string) => void;
  appName: string;
}

const IMAGE_DEFAULT = "/assets/GloWave.png";

const DesignPage = ({
  profileMode = "glowave",
  selectedBgColor,
  onBgColorChange,
  onWidgetBgColorChange,
  onIconColorChange,
  selectedWidgetBgColor,
  selectedIconColor,
  onAppNameChange,
  onFileChange,
  avatarPwa,
  isUploadingPWA = false,
  lockStates = {
    color: false,
    title: false,
    preview: false,
  },
  onLockToggle,
  appName,
}: DesignProps) => {
  const [showSelectPicture, setShowSelectPicture] = useState(false);
  const [isLimitPopupOpen, setIsLimitPopupOpen] = useState(false);
  const [isSmallIcon, setIsSmallIcon] = useState(false);
  const { isFieldDisabled, isLockIconDisabled } = useFieldDisabled(lockStates);
  const { tier } = useMembershipStore();

  // Load saved manifest khi component mount
  useEffect(() => {
    const loadSavedIcon = () => {
      const saved = loadSavedManifest();
      if (saved) return;

      const savedIcon = localStorage.getItem("customIcon");
      if (savedIcon) {
        // const savedAppName = localStorage.getItem("customAppName") || "GloWave";
        updateManifestWithIcon(savedIcon, appName);
      }
    };

    loadSavedIcon();
  }, []);

  // update manifest
  const setAppTitle = useCallback(
    (title: string) => {
      if (title && title.trim() !== "") {
        updateManifestWithIcon(avatarPwa, title);
      }
    },
    [avatarPwa],
  );

  useLockScroll(showSelectPicture || isLimitPopupOpen);

  const handleFileChange = (url: string) => {
    // updateManifestWithIcon(url, appTitle);
    updateManifestWithIcon(url, appName);
    localStorage.setItem("customIcon", url);
  };
  // select Effacer
  const handleClear = () => {
    // close popup
  };

  const handleSelectIcon = (icon: string) => {
    // updateManifestWithIcon(icon, appTitle);
    updateManifestWithIcon(icon, appName);
  };
  const { control } = useForm();
  // const appTitle = watch("title") || "GloWave";

  useEffect(() => {
    // const savedAppName = localStorage.getItem("customAppName");
    if (appName) {
      setAppTitle(appName);
      // setValue("title", savedAppName);
      updateManifestWithIcon(avatarPwa, appName);
    }
  }, [setAppTitle, appName, avatarPwa]);

  // Placeholder
  const placeholderApps = Array(3).fill(null);

  // Bottom
  const bottomApps = Array(4).fill(null);
  const isModel = profileMode === "model";

  const onAddPicture = () => {
    if (tier === "FREE") {
      setIsLimitPopupOpen(true);
      return;
    }
    return !isFieldDisabled("preview") && setShowSelectPicture(true);
  };

  return (
    <>
      <div className="mt-[30px] md:px-0">
        {/* SelectColor Section - Hidden in edit mode */}

        <div
          className={cn(
            (isModel || lockStates.color) && "rounded-xl bg-lightGray p-3",
            (isFieldDisabled("color") || (!isModel && lockStates.color)) &&
              "cursor-not-allowed",
          )}
        >
          {/* icon lock */}
          {(isModel || lockStates.color) && (
            <div className="flex w-full justify-end">
              <button
                onClick={() => onLockToggle?.("color")}
                disabled={isLockIconDisabled || (!isModel && lockStates.color)}
                className={cn(
                  (isLockIconDisabled || (!isModel && lockStates.color)) &&
                    "cursor-not-allowed",
                )}
              >
                <img
                  src={lockStates.color ? LockIcon : UnlockIcon}
                  alt={lockStates.color ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.color ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <SelectColor
            selectedBgColor={selectedBgColor}
            onBgColorChange={onBgColorChange}
            onWidgetBgColorChange={onWidgetBgColorChange}
            onIconColorChange={onIconColorChange}
            themeColorValue={selectedWidgetBgColor}
            iconColorValue={selectedIconColor}
            disabled={
              isFieldDisabled("color") || (!isModel && lockStates.color)
            }
          />
        </div>

        {/* input */}
        <div
          className={cn(
            (isModel || lockStates.title) && "rounded-xl bg-lightGray p-3",
            "mt-6 flex flex-col gap-1 md:mt-[30px]",
            (isFieldDisabled("title") || (!isModel && lockStates.title)) &&
              "cursor-not-allowed",
          )}
        >
          {(isModel || lockStates.title) && (
            <div className="flex w-full justify-end">
              <button
                onClick={() => onLockToggle?.("title")}
                disabled={isLockIconDisabled || (!isModel && lockStates.title)}
                className={cn(
                  (isLockIconDisabled || (!isModel && lockStates.title)) &&
                    "cursor-not-allowed",
                )}
              >
                <img
                  src={lockStates.title ? LockIcon : UnlockIcon}
                  alt={lockStates.title ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.title ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <BaseLabel title="Nom de l'application" />
          <div className="relative">
            <Controller
              name="title"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder="Titre de votre GloWave Profile"
                    error={error?.message}
                    isShowClear={
                      (isModel && !isFieldDisabled("title")) ||
                      (!isModel && !lockStates.title)
                    }
                    value={appName}
                    disabled={
                      isFieldDisabled("title") || (!isModel && lockStates.title)
                    }
                    onChange={(e) => {
                      field.onChange(e);
                      // setAppTitle(e.target.value);
                      // localStorage.setItem("customAppName", e.target.value);
                      updateManifestWithIcon(avatarPwa, e.target.value);
                      onAppNameChange?.(e.target.value);
                    }}
                  />
                </>
              )}
            />
          </div>
        </div>

        {/* priview mobile */}
        <div
          className={cn(
            "mb-16 mt-6 flex flex-col gap-1 sm:mb-0 md:mt-[30px]",
            (isModel || lockStates.preview) &&
              "h-full rounded-xl bg-lightGray p-3",
            (isFieldDisabled("preview") || (!isModel && lockStates.preview)) &&
              "cursor-not-allowed",
          )}
        >
          {(isModel || lockStates.preview) && (
            <div className="flex w-full justify-end">
              <button
                onClick={() => onLockToggle?.("preview")}
                disabled={
                  isLockIconDisabled || (!isModel && lockStates.preview)
                }
                className={cn(
                  (isLockIconDisabled || (!isModel && lockStates.preview)) &&
                    "cursor-not-allowed",
                )}
              >
                <img
                  src={lockStates.preview ? LockIcon : UnlockIcon}
                  alt={lockStates.preview ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.preview ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <div className="">
            <CommonButton
              variant="secondary"
              className={cn(
                "md:w-auto",
                (isFieldDisabled("preview") ||
                  (!isModel && lockStates.preview)) &&
                  "cursor-not-allowed opacity-50",
              )}
              onClick={onAddPicture}
              disabled={
                isFieldDisabled("preview") || (!isModel && lockStates.preview)
              }
            >
              <img src={Pen} alt="Pen" className="size-4" />
              <span>Modifier l'icône</span>
            </CommonButton>

            <SelectPicture
              open={showSelectPicture}
              onClose={() => setShowSelectPicture(false)}
              onSelect={handleFileChange}
              onClear={handleClear}
              onFileChange={onFileChange}
              onSelectIcon={handleSelectIcon}
              isUploadingPWA={isUploadingPWA}
            />

            <LimitPopup
              isOpen={isLimitPopupOpen}
              onClose={() => setIsLimitPopupOpen(false)}
              title="Envie d'aller plus loin dans la personnalisation ?"
            >
              <p>
                Activez une formule supérieure pour accéder à cette
                fonctionnalité.
              </p>
            </LimitPopup>

            {/* iphone */}
            <div className="background-iphone mt-4 min-h-[calc(100vh-300px)] rounded-xl pb-6 md:mt-3 md:min-h-0 md:pb-[30px]">
              <p className="pl-[15px] pt-[15px] text-xs text-lavenderGray">
                Preview
              </p>
              <div className="flex justify-center pb-6 md:pb-0">
                <div className="relative w-full max-w-[280px] md:w-auto">
                  <img
                    src={Iphone}
                    alt="Iphone"
                    className="relative z-10 w-full md:w-auto"
                  />
                  <div className="absolute right-5 top-[32px] z-10 text-black">
                    <AppIcon
                      src="/assets/icon-iphone.svg#id"
                      width={235}
                      height={11}
                    />
                  </div>
                  {/* iPhone Screen Content */}
                  <div className="absolute inset-0 z-0 mx-auto flex w-[92%] flex-col items-center">
                    {/* Gradient Background */}
                    <div
                      className="h-[97%] w-full rounded-[35px] bg-gradient-to-b from-[#FF8FE7] via-[#8000FF] to-[#000000]"
                      style={{ marginTop: "8px" }}
                    >
                      {/* Top Grid - Placeholder Apps with Active Icon */}
                      <div className="mt-16 flex flex-wrap justify-between gap-4 px-4">
                        {/* First row placeholders */}
                        {placeholderApps.map((_, index) => (
                          <div
                            key={`placeholder-top-${index}`}
                            className="size-14 rounded-[18px] bg-darkMode/50"
                          />
                        ))}

                        {/* Active App Icon */}
                        <div className="flex flex-col items-center">
                          <div className="flex size-14 items-center justify-center overflow-hidden rounded-[18px] bg-white">
                            <img
                              src={avatarPwa || IMAGE_DEFAULT}
                              alt="AppIcon"
                              className={cn(
                                isSmallIcon ? "size-[42px]" : "size-full",
                              )}
                              onLoad={(e) => {
                                const img = e.currentTarget as HTMLImageElement;
                                const small =
                                  img.naturalWidth < 56 ||
                                  img.naturalHeight < 56;
                                setIsSmallIcon(small);
                              }}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = IMAGE_DEFAULT;
                              }}
                            />
                          </div>
                          <p className="mt-1 text-xs font-medium">
                            {/* {appTitle.length > 8
                              ? appTitle.slice(0, 7) + "..."
                              : appTitle} */}
                            {appName.length > 8
                              ? appName.slice(0, 7) + "..."
                              : appName}
                          </p>
                        </div>
                      </div>

                      {/* Search Bar */}
                      {/* <div className="relative bottom-0 mx-auto w-[80%] rounded-full bg-[#1C1C1E]/50 px-4 py-2 text-center text-xs text-white/50">
                    Rechercher
                  </div> */}

                      {/* Bottom Grid - Placeholder Apps */}
                      <div className="absolute bottom-8 left-0 right-0 mx-2 rounded-xl">
                        <div className="mx-3 my-1 flex justify-between gap-3 px-3">
                          {bottomApps.map((_, index) => (
                            <div
                              key={`bottom-${index}`}
                              className="size-[37px] rounded-xl bg-darkMode/50"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DesignPage;
