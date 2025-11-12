import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import CommonButton from "@/components/common/button";
import { Spinner } from "@/components/common/loading";

import Profile from "@/assets/sheet.svg"; // icon upload
import { cn } from "@/lib/utils";
import { IconActions } from "@/services/icon/actions";
import { type Icon } from "@/services/icon/types";
import { UploadActions } from "@/services/upload-image/actions";
import { handleError } from "@/utils";

const ACCEPTED_TYPES = ["application/pdf"];

interface PersonalWidgetPdfProps {
  mode?: "create" | "edit";
  initialTitle?: string;
  initialUrl?: string;
  initialId?: string | undefined;
  onBackToRoot?: () => void;
  onBackToCard?: () => void;
  onWidgetAdded?: (widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
  }) => void;
  onUpdate?: (widget: {
    icon: string;
    name: string;
    url: string;
    image: string;
    _id: string | undefined;
  }) => void;

  onDelete?: (index: number) => void;
  deleteIndex?: number;
}

const PersonalWidgetPdf = ({
  mode = "create",
  initialTitle,
  initialUrl,
  initialId,
  onBackToRoot,
  onBackToCard,
  onWidgetAdded,
  onUpdate,
  onDelete,
  deleteIndex,
}: PersonalWidgetPdfProps) => {
  const { control, handleSubmit } = useForm({
    defaultValues: { title: initialTitle || "" },
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const [pdfIcon, setPdfIcon] = useState<Icon | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Fetch icons to get the PDF icon (id + image)
  useEffect(() => {
    const fetchIcons = async () => {
      try {
        const res = await IconActions.GetListIcon();
        const found = res.payload.find((i) => i.name.toLowerCase() === "pdf");
        if (found) setPdfIcon(found);
      } catch (err) {
        handleError(err);
      }
    };
    fetchIcons();
  }, []);

  const onSubmit = async (data: any) => {
    if (mode === "create" && !selectedFile) {
      return;
    }

    try {
      setIsUploading(true);

      let resolvedUrl = initialUrl || "";

      // Upload file if it's a new file (both create and edit modes)
      if (selectedFile) {
        const res = await UploadActions.UploadFile(selectedFile);
        const uploadedUrl = res?.payload?.[0];
        if (uploadedUrl) {
          resolvedUrl = uploadedUrl;
        }
      }

      const widgetData = {
        icon: pdfIcon?._id || "",
        name: data.title,
        url: resolvedUrl,
        image: pdfIcon?.image || "",
        _id: mode === "create" ? undefined : initialId,
      };

      if (mode === "edit") {
        onUpdate?.(widgetData);
        onBackToRoot?.();
        return;
      }

      onWidgetAdded?.(widgetData);

      // Navigate back to root after adding widget
      onBackToRoot?.();
    } catch (error) {
      handleError(error);
    } finally {
      setIsUploading(false);
    }
  };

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

  const handleClearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDelete = () => {
    if (onDelete && deleteIndex !== undefined) {
      onDelete(deleteIndex);
      onBackToRoot?.();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div
        className={cn(
          "input-border background-calendar rounded-xl border p-5 backdrop-blur-[60px] backdrop-filter transition-opacity duration-500 ease-in-out",
          isClosing ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <div className="flex items-center justify-between">
          <button
            type="button"
            className="h-[22px] w-[22px] rounded-[5px] bg-white/10 p-[2px] text-gray-400 flex-center"
            onClick={onBackToCard}
          >
            <AppIcon src="/assets/chevron-left.svg#id" width={6} height={14} />
          </button>
          <p className="text-base font-medium leading-[100%]">Widget PDF</p>
          <button
            type="button"
            className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
            onClick={handleClose}
          >
            <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
          </button>
        </div>

        <div className="mt-[25px] w-full space-y-1">
          <BaseLabel title="Titre du widget" />
          <Controller
            control={control}
            name="title"
            rules={{ required: "Le titre est requis" }}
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

        {/* Upload area */}
        <div className="relative">
          <div
            className={cn(
              "mt-6 flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#6B5A7A] bg-GunmetalGray/30 p-6 backdrop-blur-md",
              isUploading && "pointer-events-none opacity-50",
            )}
            onClick={() => !isUploading && fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
          >
            <div className="mb-2 text-4xl text-[#A18AFF]">
              <img src={Profile} alt="Profile" className="size-[32px]" />
            </div>
            <div className="mb-[10px] text-center text-textMeglowave">
              Sélectionnez le fichier à télécharger, ou faites-le
              glisser-déposer
            </div>
            <div className="text-[10px] text-textMeglowave">
              Types de fichiers acceptés : PDF
            </div>
            {selectedFile ? (
              <div className="mt-2 text-xs text-white">{selectedFile.name}</div>
            ) : null}
            <input
              ref={fileInputRef}
              type="file"
              accept={ACCEPTED_TYPES.join(",")}
              className="hidden"
              onChange={handleFileChange}
              disabled={isUploading}
            />
          </div>

          {isUploading && (
            <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/50 backdrop-blur-sm">
              <Spinner size={24} className="text-white" />
            </div>
          )}
        </div>

        {/* button */}
        <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row">
          {mode === "edit" && onDelete && deleteIndex !== undefined ? (
            // Button Supprimer for edit of profile
            <CommonButton
              variant="quaternary"
              className="flex-1 text-base font-normal"
              type="button"
              onClick={handleDelete}
            >
              <AppIcon
                src="/assets/delete-icon.svg#id"
                width={18}
                height={18}
              />
              <span>Supprimer</span>
            </CommonButton>
          ) : (
            // Button Effacer defaut
            <CommonButton
              variant="quaternary"
              className="flex-1 text-base font-normal"
              type="button"
              onClick={handleClearFile}
            >
              Effacer
            </CommonButton>
          )}
          <CommonButton
            variant="secondary"
            className="flex-1"
            type="submit"
            disabled={isUploading}
          >
            <AppIcon src="/assets/plus-icon.svg#id" width={12} height={12} />
            <span className="text-base font-normal">
              {mode === "edit" ? "Mettre à jour" : "Ajouter votre widget"}
            </span>
          </CommonButton>
        </div>
      </div>
    </form>
  );
};

export default PersonalWidgetPdf;
