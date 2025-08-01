import React, { useRef } from "react";

import CommonButton from "@/components/common/button";

import Close from "@/assets/Close.svg";
import Profile from "@/assets/sheet.svg";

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

const SelectPicture: React.FC<SelectPictureProps> = ({
  open,
  onClose,
  onSelect,
  onClear,
  iconList,
  onSelectIcon,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onSelect(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-darkGrape/50 p-6 backdrop-blur-md">
      <div className="relative w-full max-w-[600px] rounded-2xl bg-GunmetalGray/30 p-6 backdrop-blur-md">
        {/* Close button */}
        <button
          className="absolute right-3 top-3 text-gray-400 hover:text-white"
          onClick={onClose}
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
              className="hover:border-lightIndigo size-14 rounded-xl border-2 border-transparent transition"
              onClick={() => onSelectIcon(icon)}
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
          className="border-darkLavender flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed bg-GunmetalGray/30 p-6 backdrop-blur-md"
          onClick={() => fileInputRef.current?.click()}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <div className="text-lightIndigo mb-2 text-4xl">
            <img src={Profile} alt="Profile" className="size-[32px]" />
          </div>
          <div className="mb-[10px] text-center text-textMeglowave">
            Sélectionnez le fichier à télécharger, ou faites-le glisser-déposer
          </div>
          <div className="text-[10px] text-textMeglowave">
            Types de fichiers acceptés : JPEG, PNG, GIF, WebP, AVIF, SVG, BMP,
            HEIC, HEIF
          </div>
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
            onClick={onClear}
            type="button"
          >
            Effacer
          </CommonButton>
          <CommonButton
            variant="secondary"
            className="flex-1"
            onClick={() => fileInputRef.current?.click()}
            type="button"
          >
            Télécharger
          </CommonButton>
        </div>
      </div>
    </div>
  );
};

export default SelectPicture;
