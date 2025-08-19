import React, { useEffect, useRef, useState } from "react";

import CommonButton from "@/components/common/button";

import Close from "@/assets/Close.svg";
import Profile from "@/assets/sheet.svg";
import { cn } from "@/lib/utils";
import { updateManifestWithIcon } from "@/utils/updateManifest";

interface SelectPictureProps {
  open: boolean;
  onClose: () => void;
  onSelect: (file: File) => void;
  onClear: () => void;
  iconList: string[];
  onSelectIcon: (icon: string) => void;
}

const ACCEPTED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "image/webp",
  "image/avif",
  "image/svg+xml",
  "image/bmp",
  "image/heic",
  "image/heif",
];

const SelectPicture = ({
  open,
  onClose,
  onSelect,
  onClear,
  iconList,
  onSelectIcon,
}: SelectPictureProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [tempSelection, setTempSelection] = useState<{
    type: "file" | "icon";
    value: File | string;
  } | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  // Load current icon from localStorage when component mounts
  useEffect(() => {
    if (open) {
      const savedIcon = localStorage.getItem("customIcon");
      if (savedIcon) {
        const isInList = iconList.some((icon) => {
          if (icon.startsWith("http://") || icon.startsWith("https://")) {
            return savedIcon === icon;
          } else {
            const fullIconPath = `${window.location.origin}${icon}`;
            return savedIcon === fullIconPath || savedIcon === icon;
          }
        });
        if (isInList) {
          setTempSelection({ type: "icon", value: savedIcon });
        }
      }
    }
  }, [open, iconList]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setTempSelection({ type: "file", value: file });

      // Create preview URL for the selected file
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      console.log(url);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setTempSelection({ type: "file", value: file });

      // Create preview URL for the dropped file
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleSelectIcon = (icon: string) => {
    setTempSelection({ type: "icon", value: icon });
    setPreviewUrl(null);
  };

  const handleApply = () => {
    if (tempSelection) {
      const appName = localStorage.getItem("customAppName") || "GloWave";

      if (tempSelection.type === "file") {
        const file = tempSelection.value as File;
        const fileUrl = URL.createObjectURL(file);

        updateManifestWithIcon(fileUrl, appName);

        localStorage.setItem("customIcon", fileUrl);
        onSelect(file);
      } else {
        let iconUrl = tempSelection.value as string;

        if (
          !iconUrl.startsWith("data:") &&
          !iconUrl.startsWith("blob:") &&
          !iconUrl.startsWith("http://") &&
          !iconUrl.startsWith("https://")
        ) {
          iconUrl = `${window.location.origin}${iconUrl}`;
        }

        updateManifestWithIcon(iconUrl, appName);

        localStorage.setItem("customIcon", iconUrl);
        onSelectIcon(iconUrl);
      }

      setTempSelection(null);
      setPreviewUrl(null);
      onClose();
    }
  };

  const handleClose = () => {
    setTempSelection(null);
    setPreviewUrl(null);
    onClose();
  };

  const handleClear = () => {
    setTempSelection(null);
    setPreviewUrl(null);
    onClear();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-darkGrape/50 p-6 backdrop-blur-md">
      <div className="relative w-full max-w-[600px] rounded-2xl bg-GunmetalGray/30 p-6 backdrop-blur-md">
        {/* Close button */}
        <button
          className="absolute right-3 top-3 text-gray-400 hover:text-white"
          onClick={handleClose}
        >
          <img src={Close} alt="Close" />
        </button>

        {/* Title */}
        <div className="mb-4 text-lg font-semibold text-white">
          Modifier l'icône
        </div>

        {/* Icon List */}
        <div className="mb-4 flex flex-wrap justify-center gap-3">
          {iconList.map((icon, idx) => (
            <button
              key={icon}
              type="button"
              className={cn(
                "size-14 rounded-xl border-2 transition hover:border-lightIndigo",
                tempSelection?.type === "icon" && tempSelection.value === icon
                  ? "border-lightIndigo"
                  : "border-transparent",
              )}
              onClick={() => handleSelectIcon(icon)}
            >
              <img
                src={icon}
                alt={`icon-${idx}`}
                className="size-full rounded-xl object-cover"
              />
            </button>
          ))}
        </div>

        {/* Upload area */}
        <div
          className={cn(
            "flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed p-6 backdrop-blur-md",
            tempSelection?.type === "file"
              ? "border-lightIndigo bg-lightIndigo/10"
              : "border-darkLavender bg-GunmetalGray/30",
          )}
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          {previewUrl ? (
            // Show preview image
            <div className="flex flex-col items-center">
              <div className="mb-4 size-20 overflow-hidden rounded-xl">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="size-full object-cover"
                />
              </div>
            </div>
          ) : (
            // Show upload interface
            <>
              <div className="mb-2 text-4xl text-lightIndigo">
                <img src={Profile} alt="Profile" className="size-[32px]" />
              </div>
              <div className="mb-[10px] text-center text-textMeglowave">
                Sélectionnez le fichier à télécharger, ou faites-le
                glisser-déposer
              </div>
              <div className="text-[10px] text-textMeglowave">
                Types de fichiers acceptés : JPEG, PNG, GIF, WebP, AVIF, SVG,
                BMP, HEIC, HEIF
              </div>
            </>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_TYPES.join(",")}
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        <div className="mt-6 flex justify-between gap-4">
          <CommonButton
            variant="secondary"
            className="flex-1"
            onClick={handleClear}
            type="button"
          >
            Effacer
          </CommonButton>
          <CommonButton
            variant="secondary"
            className="flex-1"
            onClick={handleApply}
            type="button"
            disabled={!tempSelection}
          >
            Télécharger
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default SelectPicture;
