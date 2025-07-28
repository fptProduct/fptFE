import { useRef, useState } from "react";
import { Control, Controller } from "react-hook-form";

import pen from "@/assets/pen-icon.svg";
import picture from "@/assets/picture-icon.svg";

import type { CreateProfileFormValues } from "./validate-popup";

interface AvatarUploadProps {
  control: Control<CreateProfileFormValues>;
  name: string;
}

const AvatarUpload = ({ control, name }: AvatarUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    onChange: (file: File) => void,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      onChange(file);
    }
  };

  return (
    <Controller
      name={name as keyof CreateProfileFormValues}
      control={control}
      render={({ field }) => (
        <div>
          <input
            type="file"
            hidden
            accept="image/*"
            ref={fileInputRef}
            onChange={(e) => handleFileChange(e, field.onChange)}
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
