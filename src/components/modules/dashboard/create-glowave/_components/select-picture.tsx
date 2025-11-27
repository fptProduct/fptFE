import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

import CommonButton from "@/components/common/button";
import { Spinner } from "@/components/common/loading";

import Close from "@/assets/Close.svg";
import Profile from "@/assets/sheet.svg";
import { cn } from "@/lib/utils";
import { updateManifestWithIcon } from "@/utils/updateManifest";

interface SelectPictureProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  onClear: () => void;
  // iconList: string[];
  onSelectIcon: (icon: string) => void;
  onFileChange: (file: File) => Promise<string | undefined>;
  isUploadingPWA: boolean;
}

const ACCEPTED_TYPES = ["image/jpeg", "image/png"];

const SelectPicture = ({
  open,
  onClose,
  onSelect,
  onClear,
  // iconList,
  onSelectIcon,
  onFileChange,
  isUploadingPWA = false,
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
        // const isInList = iconList.some((icon) => {
        //   if (icon.startsWith("http://") || icon.startsWith("https://")) {
        //     return savedIcon === icon;
        //   } else {
        //     const fullIconPath = `${window.location.origin}${icon}`;
        //     return savedIcon === fullIconPath || savedIcon === icon;
        //   }
        // });
        // if (isInList) {
        //   setTempSelection({ type: "icon", value: savedIcon });
        // }
      }
    }
  }, [open]);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const isAllowedType =
        ACCEPTED_TYPES.includes(file.type) || /\.(png|jpe?g)$/i.test(file.name);

      if (!isAllowedType) {
        toast.error("Veuillez utiliser un fichier PNG, JPG ou JPEG");
        if (e.target) {
          e.target.value = "";
        }
        return;
      }

      // Validate image dimensions
      const img = new Image();
      const url = URL.createObjectURL(file);

      img.onload = () => {
        // Clean up the temporary URL
        URL.revokeObjectURL(url);

        if (img.width < 80 || img.height < 80) {
          toast.error(
            `La taille de l'image doit être d'au moins 80x80 pixels. Taille actuelle: ${img.width}x${img.height} pixels.`,
          );

          if (e.target) {
            e.target.value = "";
          }
          return;
        }

        if (img.width > 512 || img.height > 512) {
          toast.error(
            `La taille de l'image ne doit pas dépasser 512x512 pixels. Taille actuelle: ${img.width}x${img.height} pixels.`,
          );
          // Reset the input
          if (e.target) {
            e.target.value = "";
          }
          return;
        }

        // If validation passes, set the selection
        setTempSelection({ type: "file", value: file });
        setPreviewUrl(URL.createObjectURL(file));
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        toast.error(
          "Impossible de lire le fichier image. Veuillez sélectionner un fichier image valide.",
        );
        if (e.target) {
          e.target.value = "";
        }
      };

      img.src = url;
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const isAllowedType =
        ACCEPTED_TYPES.includes(file.type) || /\.(png|jpe?g)$/i.test(file.name);

      if (!isAllowedType) {
        toast.error("Veuillez utiliser un fichier PNG, JPG ou JPEG");
        return;
      }

      // Validate image dimensions
      const img = new Image();
      const url = URL.createObjectURL(file);

      img.onload = () => {
        // Clean up the temporary URL
        URL.revokeObjectURL(url);

        if (img.width < 80 || img.height < 80) {
          toast.error(
            `La taille de l'image doit être d'au moins 80x80 pixels. Taille actuelle: ${img.width}x${img.height} pixels.`,
          );
          return;
        }

        if (img.width > 512 || img.height > 512) {
          toast.error(
            `La taille de l'image ne doit pas dépasser 512x512 pixels. Taille actuelle: ${img.width}x${img.height} pixels.`,
          );
          return;
        }

        // If validation passes, set the selection
        setTempSelection({ type: "file", value: file });
        setPreviewUrl(URL.createObjectURL(file));
      };

      img.onerror = () => {
        URL.revokeObjectURL(url);
        toast.error(
          "Impossible de lire le fichier image. Veuillez sélectionner un fichier image valide.",
        );
      };

      img.src = url;
    }
  };

  // const handleSelectIcon = (icon: string) => {
  //   setTempSelection({ type: "icon", value: icon });
  //   setPreviewUrl(null);
  // };

  const handleApply = async () => {
    if (tempSelection) {
      const appName = localStorage.getItem("customAppName") || "GloWave";

      if (tempSelection.type === "file") {
        const file = tempSelection.value as File;
        const uploadedUrl = await onFileChange(file);
        if (uploadedUrl) {
          updateManifestWithIcon(uploadedUrl, appName);
          localStorage.setItem("customIcon", uploadedUrl);
          onSelect(uploadedUrl);
        }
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
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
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
              <div className="mb-4 size-20">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="size-full object-contain"
                />
              </div>
            </div>
          ) : (
            // Show upload interface
            <>
              <div className="mb-2 text-4xl text-lightIndigo">
                <img src={Profile} alt="Profile" className="size-[32px]" />
              </div>
              <p className="mb-[10px] text-center text-textMeglowave">
                Sélectionnez le fichier à télécharger, ou faites-le
                glisser-déposer
              </p>
              <p className="text-[10px] text-textMeglowave">
                Types de fichiers acceptés : JPEG, JPG, PNG
              </p>
              <p className="text-[10px] text-textMeglowave">
                Taille : 80x80 à 512x512 pixels
              </p>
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
            {isUploadingPWA ? (
              <div className="flex items-center gap-2">
                <Spinner size={16} className="text-white" />
                <span>Téléchargement...</span>
              </div>
            ) : (
              "Télécharger"
            )}
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default SelectPicture;
