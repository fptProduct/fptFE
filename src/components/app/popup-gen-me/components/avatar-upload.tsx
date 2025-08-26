import { useRef } from "react";
import { Control, Controller } from "react-hook-form";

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

const AvatarUpload = ({
  control,
  name,
  preview,
  setPreview,
}: AvatarUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleError = useHandleError();

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const res = await UploadActions.UploadFile(file);
        const uploadedUrl = res?.payload?.[0];
        if (uploadedUrl) {
          setPreview(uploadedUrl);
        }
      } catch (err: any) {
        handleError(err);
      }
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
            accept="image/*"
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
          </div>
        </div>
      )}
    />
  );
};

export default AvatarUpload;
