import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";

import ButtonAdd from "@/assets/button_add.svg";
import Cheveron from "@/assets/chevron-icon.svg";
import pen from "@/assets/pen-icon.svg";
import picture from "@/assets/picture-icon.svg";
import Right from "@/assets/right.svg";

import SocialNetworkPopup from "./socialnetwork-popup";

export const profileSchema = z.object({
  avatar: z.any().optional(),
  title: z
    .string()
    .min(1, "Le titre est requis")
    .max(25, "Maximum 25 caractères"),
  name: z.string().min(1, "Le nom est requis"),
  bio: z.string().max(80, "Maximum 80 caractères").optional(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

interface ProfilProps {
  preview: string | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onFieldChange: (field: string, value: string) => void;
}

const Profil = ({ preview, onFileChange, onFieldChange }: ProfilProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [titleLength, setTitleLength] = useState(0);
  const [bioLength, setBioLength] = useState(0);

  const { control } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      title: "",
      name: "",
      bio: "",
    },
  });

  const handleSocialNetworkSelect = (network: string) => {
    // Handle the selected social network here
    console.log("Selected network:", network);
  };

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
            onChange={onFileChange}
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
                    maxLength={25}
                    onChange={(e) => {
                      field.onChange(e);
                      onFieldChange("title", e.target.value);
                      setTitleLength(e.target.value.length);
                    }}
                  />
                  <p className="mt-1 text-right text-[10px] text-boderSidebar">
                    {titleLength}/25
                  </p>
                </>
              )}
            />
          </div>
        </div>
      </div>

      {/* Bio Section */}
      <div className="mt-3">
        <BaseLabel title="Bio" />
        <div className="relative">
          <Controller
            name="bio"
            control={control}
            render={({ field, fieldState: { error } }) => (
              <>
                <BaseTextarea
                  {...field}
                  placeholder="Votre bio ici..."
                  error={error?.message}
                  className="h-32"
                  maxLength={80}
                  onChange={(e) => {
                    field.onChange(e);
                    onFieldChange("bio", e.target.value);
                    setBioLength(e.target.value.length);
                  }}
                />
                <p className="mt-1 text-right text-[10px] text-boderSidebar">
                  {bioLength}/80
                </p>
              </>
            )}
          />
        </div>
      </div>

      {/* Social Networks Section */}
      <div className="flex flex-col">
        <p className="mb-[30px] mt-3 flex items-center gap-2 text-sm text-gray-400">
          Ajoutez vos réseaux sociaux
          <button onClick={() => setIsPopupOpen(true)}>
            <img src={ButtonAdd} alt="ButtonAdd" className="size-5" />
          </button>
        </p>
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-darkGrape/50 p-1">
          <button className="flex size-7 items-center justify-center rounded-full">
            <img src={Right} alt="Right" className="size-3" />
          </button>
          <button className="flex size-7 items-center justify-center rounded-full">
            <img src={Cheveron} alt="cheveron" className="size-3" />
          </button>
        </div>
      </div>

      {/* Social Network Popup */}
      <SocialNetworkPopup
        isOpen={isPopupOpen}
        onClose={() => setIsPopupOpen(false)}
        onSelect={handleSocialNetworkSelect}
      />
    </div>
  );
};

export default Profil;
