import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";

import Profile from "@/assets/sheet.svg"; // icon upload
import { cn } from "@/lib/utils";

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

interface PersonalWidgetPdfProps {
  onBackToRoot?: () => void;
  onBackToCard?: () => void;
}

const PersonalWidgetPdf = ({
  onBackToRoot,
  onBackToCard,
}: PersonalWidgetPdfProps) => {
  const { control } = useForm();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
    }
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onBackToRoot?.();
    }, 300);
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
        <p className="text-base font-medium leading-[100%]">Widget PDF</p>
        <button
          className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          onClick={handleClose}
        >
          <AppIcon src="/assets/Close.svg" width={18} height={18} />
        </button>
      </div>

      <div className="mt-[25px] w-full space-y-1">
        <BaseLabel title="Titre du widget" />
        <Controller
          control={control}
          name="title"
          render={({ field }) => (
            <BaseInput
              {...field}
              className="h-[38px]"
              placeholder="Votre titre du widget"
            />
          )}
        />
      </div>

      {/* Upload area */}
      <div
        className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#6B5A7A] bg-GunmetalGray/30 p-6 backdrop-blur-md"
        onClick={() => fileInputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        <div className="mb-2 text-4xl text-[#A18AFF]">
          <img src={Profile} alt="Profile" className="size-[32px]" />
        </div>
        <div className="mb-[10px] text-center text-textMeglowave">
          Sélectionnez le fichier à télécharger, ou faites-le glisser-déposer
        </div>
        <div className="text-[10px] text-textMeglowave">
          Types de fichiers acceptés : JPEG, PNG, GIF, WebP, AVIF, SVG, BMP,
          HEIC, HEIF
        </div>
        {selectedFile && (
          <div className="mt-2 text-xs text-white">{selectedFile.name}</div>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPTED_TYPES.join(",")}
          className="hidden"
          onChange={handleFileChange}
        />
      </div>

      {/* button */}
      <div className="mt-6 flex justify-between gap-4">
        <CommonButton
          variant="quaternary"
          className="flex-1 text-base font-normal"
          type="button"
        >
          Effacer
        </CommonButton>
        <CommonButton variant="secondary" className="flex-1" type="button">
          <AppIcon src="/assets/plus-icon.svg" width={12} height={12} />
          <span className="text-base font-normal">Ajouter votre widget</span>
        </CommonButton>
      </div>
    </div>
  );
};

export default PersonalWidgetPdf;
