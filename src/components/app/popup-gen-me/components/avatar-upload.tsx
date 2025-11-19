import { useRef, useState } from "react";
import { Control, Controller } from "react-hook-form";
import toast from "react-hot-toast";

import { Spinner } from "@/components/common/loading";

import pen from "@/assets/pen-icon.svg";
import picture from "@/assets/picture-icon.svg";
import useHandleError from "@/hooks/use-handle-error";
import { UploadActions } from "@/services/upload-image/actions";

import type { CreateProfileFormValues } from "./validate-popup";

interface AvatarUploadProps {
  control: Control<CreateProfileFormValues>;
  name: string;
  preview?: string;
  setPreview: (preview: string) => void;
}

const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];

const AvatarUpload = ({
  control,
  name,
  preview,
  setPreview,
}: AvatarUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const handleError = useHandleError();

  const [isUploading, setIsUploading] = useState(false);

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isAllowed =
      ALLOWED_TYPES.includes(file.type) ||
      /\.(png|jpe?g|webp)$/i.test(file.name);

    if (!isAllowed) {
      toast.error("Veuillez utiliser un fichier PNG, JPG, JPEG ou WEBP");
      if (e.target) e.target.value = "";
      return;
    }

    try {
      setIsUploading(true);
      const res = await UploadActions.UploadFile(file);
      const uploadedUrl = res?.payload?.[0];
      if (uploadedUrl) {
        setPreview(uploadedUrl);
      }
    } catch (err: any) {
      handleError(err);
    } finally {
      setIsUploading(false);
      if (e.target) e.target.value = "";
    }
  };

  return (
    <Controller
      name={name as keyof CreateProfileFormValues}
      control={control}
      render={() => (
        <div>
          <input
            type="file"
            hidden
            accept={ALLOWED_TYPES.join(",")}
            ref={fileInputRef}
            onChange={(e) => onFileChange(e)}
          />
          <div
            className="relative flex size-[128px] cursor-pointer items-center justify-center rounded-full bg-charcoalPurple"
            onClick={() => fileInputRef.current?.click()}
          >
            {preview ? (
              <img
                src={preview}
                alt="avatar"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <img src={picture} alt="image icon" />
            )}
            <div className="absolute bottom-[1px] right-[1px] flex size-8 cursor-pointer items-center justify-center rounded-full bg-electricPurple">
              <img src={pen} alt="pen icon" />
            </div>

            {isUploading && (
              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/50">
                <Spinner size={24} className="text-white" />
              </div>
            )}
          </div>
        </div>
      )}
    />
  );
};

export default AvatarUpload;
