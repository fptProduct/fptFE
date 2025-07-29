import { useRef } from "react";
import { Control, Controller } from "react-hook-form";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";

import Cheveron from "@/assets/chevron-icon.svg";
import pen from "@/assets/pen-icon.svg";
import picture from "@/assets/picture-icon.svg";
import Right from "@/assets/right.svg";

export const profileSchema = z.object({
  avatar: z.any().optional(),
  title: z.string().min(1, "Le titre est requis"),
  name: z.string().min(1, "Le nom est requis"),
  bio: z.string().optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

interface ProfilProps {
  control: Control<ProfileFormValues>;
  preview: string | null;
  // onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFieldChange: (field: string, value: string) => void;
}

const Profil = ({
  control,
  preview,
  //   onFileChange,
  onFieldChange,
}: ProfilProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="">
      {/* Profile Section */}
      <div className="flex flex-col gap-3">
        <div>
          <input
            type="file"
            hidden
            accept="image/*"
            ref={fileInputRef}
            // onChange={onFileChange}
          />
          <div
            className="relative flex size-20 cursor-pointer items-center justify-center rounded-full bg-charcoalPurple"
            onClick={() => fileInputRef.current?.click()}
          >
            {preview ? (
              <img
                src={preview}
                alt="avatar"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <img src={picture} alt="image icon" className="size-8" />
            )}
            <div className="absolute bottom-0 right-0 flex size-6 cursor-pointer items-center justify-center rounded-full bg-electricPurple">
              <img src={pen} alt="pen icon" className="size-3" />
            </div>
          </div>
        </div>
        <div className="flex-1">
          <BaseLabel title="Titre de la GloWave" />
          <Controller
            name="title"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <BaseInput
                {...field}
                type="text"
                placeholder="Titre de votre GloWave"
                error={error?.message}
                isShowClear
                onChange={(e) => {
                  field.onChange(e);
                  onFieldChange("title", e.target.value);
                }}
              />
            )}
          />
        </div>
      </div>

      {/* Bio Section */}
      <div className="mt-3">
        <BaseLabel title="Bio" />
        <Controller
          name="bio"
          control={control}
          render={({ field, fieldState: { error } }) => (
            <BaseTextarea
              {...field}
              placeholder="Votre bio ici..."
              error={error?.message}
              className="h-32"
              onChange={(e) => {
                field.onChange(e);
                onFieldChange("bio", e.target.value);
              }}
            />
          )}
        />
      </div>

      {/* Social Networks Section */}
      <div>
        <p className="mb-2 text-sm text-gray-400">
          Ajoutez vos réseaux sociaux
          <button>
            <img src="" alt="" />
          </button>
        </p>
        <div className="flex w-fit items-center gap-2 rounded-full bg-darkGrape/50 p-1">
          <button className="flex size-7 items-center justify-center rounded-full">
            <img src={Right} alt="Right" className="size-3" />
          </button>
          <button className="flex size-7 items-center justify-center rounded-full">
            <img src={Cheveron} alt="cheveron" className="size-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Profil;
