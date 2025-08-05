import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import IconIphone from "@/assets/icon-iphone.svg";
import Iphone from "@/assets/iphone.svg";
import LockIcon from "@/assets/lock-red.svg";
import Pen from "@/assets/pen-icon.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import useLockScroll from "@/hooks/use-lock-scroll";
import { cn } from "@/lib/utils";
import {
  loadSavedManifest,
  updateManifestWithIcon,
} from "@/utils/updateManifest";

import SelectColor from "./select-color";
import SelectPicture from "./select-picture";

const iconList = ["/icons/IMGPNG.png", "/icons/ADDRESSPNG.png"];

// interface DesignPageProps {
//   preview?: string | null;
//   themeColor?: string;
//   iconColor?: string;
// }
interface DesignProps {
  profileMode?: "glowave" | "module";
}

const DesignPage = ({ profileMode = "glowave" }: DesignProps) => {
  const [themeColor, setThemeColor] = useState("#000");
  const [iconColor, setIconColor] = useState("#ffffff");
  const [selectedIcon, setSelectedIcon] = useState(iconList[0]);
  const [showSelectPicture, setShowSelectPicture] = useState(false);
  const [lockStates, setLockStates] = useState({
    color: false,
    title: false,
    preview: false,
  });

  // Load saved manifest khi component mount
  useEffect(() => {
    const saved = loadSavedManifest();
    if (saved) {
      setSelectedIcon(saved.icon);
      setThemeColor(saved.themeColor);
    }
  }, []);

  // update manifest
  const setAppTitle = (title: string) => {
    if (title && title.trim() !== "") {
      updateManifestWithIcon(selectedIcon, title, themeColor);
    }
  };
  const handleLockToggle = (section: string) => {
    setLockStates((prev) => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }));
  };

  useLockScroll(showSelectPicture);

  // select file
  const handleSelect = (file: File) => {
    const url = URL.createObjectURL(file);
    setSelectedIcon(url);
    updateManifestWithIcon(url, appTitle, themeColor);
  };

  // select Effacer
  const handleClear = () => {
    // Không làm gì khi clear, chỉ đóng popup
  };

  const handleSelectIcon = (icon: string) => {
    setSelectedIcon(icon);
    // Cập nhật manifest với icon mới
    updateManifestWithIcon(icon, appTitle, themeColor);
  };
  const { control, watch } = useForm();
  const appTitle = watch("title") || "ANFCI";

  // Placeholder
  const placeholderApps = Array(3).fill(null);

  // Bottom
  const bottomApps = Array(4).fill(null);
  const isModule = profileMode === "module";

  return (
    <>
      <div className="mt-[30px] px-4 md:px-0">
        <div className={cn(isModule && "rounded-xl bg-lightGray p-3")}>
          {/* icon lock */}
          {isModule && (
            <div className="flex w-full justify-end">
              <button onClick={() => handleLockToggle("color")}>
                <img
                  src={lockStates.color ? LockIcon : UnlockIcon}
                  alt={lockStates.color ? "lock" : "unlock"}
                  className={cn(
                    "rounded-sm p-[5px] transition-colors",
                    lockStates.color ? "bg-LockRed" : "bg-TranslucentWhite",
                  )}
                />
              </button>
            </div>
          )}
          <SelectColor
            onThemeColorChange={setThemeColor}
            onIconColorChange={setIconColor}
            selectedIcon={selectedIcon}
            appTitle={appTitle}
          />
        </div>
        {/* input */}
        <div
          className={cn(
            isModule && "rounded-xl bg-lightGray p-3",
            "mt-6 flex flex-col gap-1 md:mt-[30px]",
          )}
        >
          {isModule && (
            <div className="flex w-full justify-end">
              <button onClick={() => handleLockToggle("title")}>
                <img
                  src={lockStates.title ? LockIcon : UnlockIcon}
                  alt={lockStates.title ? "lock" : "unlock"}
                  className={cn(
                    "size-7 rounded-sm p-[5px] transition-colors",
                    lockStates.title ? "bg-LockRed" : "bg-TranslucentWhite",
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
                    placeholder="Titre de votre GloWave"
                    error={error?.message}
                    isShowClear
                    onChange={(e) => {
                      field.onChange(e);
                      setAppTitle(e.target.value);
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
            "mt-6 flex flex-col gap-1 md:mt-[30px]",
            isModule && "h-full rounded-xl bg-lightGray p-3",
          )}
        >
          {isModule && (
            <div className="flex w-full justify-end">
              <button onClick={() => handleLockToggle("preview")}>
                <img
                  src={lockStates.preview ? LockIcon : UnlockIcon}
                  alt={lockStates.preview ? "lock" : "unlock"}
                  className={cn(
                    "size-7 rounded-sm p-[5px] transition-colors",
                    lockStates.preview ? "bg-LockRed" : "bg-TranslucentWhite",
                  )}
                />
              </button>
            </div>
          )}
          <div className="">
            <CommonButton
              variant="secondary"
              className="md:w-auto"
              onClick={() => setShowSelectPicture(true)}
            >
              <img src={Pen} alt="Pen" className="size-4" />
              <span className="ml-2">Modifier l'icône</span>
            </CommonButton>
            <SelectPicture
              open={showSelectPicture}
              onClose={() => setShowSelectPicture(false)}
              onSelect={handleSelect}
              onClear={handleClear}
              iconList={iconList}
              onSelectIcon={handleSelectIcon}
            />
            {/* iphone */}
            <div className="mt-4 min-h-[calc(100vh-300px)] rounded-xl bg-TranslucentWhite pb-6 md:mt-3 md:min-h-0 md:pb-[30px]">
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
                  <div className="absolute left-1/2 top-5 z-20 h-[30px] w-[95px] -translate-x-1/2 rounded-[20px] bg-black"></div>
                  <img
                    src={IconIphone}
                    alt=""
                    className="absolute right-5 top-7 z-20"
                  />
                  {/* iPhone Screen Content */}
                  <div className="absolute inset-0 z-10 mx-auto flex w-[92%] flex-col items-center">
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

                        {/* Second row with active icon
                    {placeholderApps.map((_, index) => (
                      <div
                        key={`placeholder-bottom-${index}`}
                        className="size-14 rounded-[18px] bg-[#1C1C1E]/50"
                      />
                    ))} */}
                        {/* Active App Icon */}
                        <div className="flex flex-col items-center">
                          <div
                            className="size-14 rounded-[18px]"
                            style={{ backgroundColor: themeColor }}
                          >
                            {selectedIcon && (
                              <img
                                src={selectedIcon}
                                alt="AppIcon"
                                className="size-full rounded-[18px] object-cover"
                              />
                            )}
                          </div>
                          <p
                            className="mt-1 text-xs font-medium"
                            style={{ color: iconColor }}
                          >
                            {appTitle.length > 8
                              ? appTitle.slice(0, 7) + "..."
                              : appTitle}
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
