import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import AppIcon from "@/components/app/app-icon";
import BaseInput from "@/components/common/base-input";
import BaseLabel from "@/components/common/base-label";
import BaseTextarea from "@/components/common/base-textarea";

import ButtonAdd from "@/assets/button_add.svg";
import Cheveron from "@/assets/chevron-icon.svg";
import LockIcon from "@/assets/lock-red.svg";
import pen from "@/assets/pen-icon.svg";
import picture from "@/assets/picture-icon.svg";
import Right from "@/assets/right.svg";
import UnlockIcon from "@/assets/un-lock.svg";
import { cn } from "@/lib/utils";

import InformationSocialPopup from "./information-social-popup";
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
  titleValue: string;
  bioValue?: string;
  profileMode?: "glowave" | "module";
  isEditMode?: boolean;
  selectedSocialNetworks?: {
    icon: string;
    name: string;
    value: string;
    url?: string;
  }[];
  onSocialNetworkAdd?: (network: {
    icon: string;
    name: string;
    value: string;
    url: string;
  }) => void;
}

const Profil = ({
  preview,
  onFileChange,
  onFieldChange,
  profileMode = "glowave",
  isEditMode = false,
  selectedSocialNetworks = [],
  titleValue,
  bioValue,
  onSocialNetworkAdd,
}: ProfilProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const [selectedNetwork, setSelectedNetwork] = useState<{
    icon: string;
    name: string;
    value: string;
  } | null>(null);
  const [titleLength, setTitleLength] = useState(0);
  const [bioLength, setBioLength] = useState(0);
  const [lockStates, setLockStates] = useState({
    avatar: false,
    title: false,
    bio: false,
    social: false,
  });

  const { control } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      title: "",
      name: "",
      bio: "",
    },
  });

  const handleSocialNetworkSelect = (network: {
    icon: string;
    name: string;
    value: string;
  }) => {
    setSelectedNetwork(network);
    // Don't close the social network popup when selecting an item
  };

  const handleSocialNetworkAdd = (widget: {
    icon: string;
    name: string;
    url: string;
  }) => {
    if (onSocialNetworkAdd && selectedNetwork) {
      onSocialNetworkAdd({
        icon: selectedNetwork.icon,
        name: selectedNetwork.name,
        value: selectedNetwork.value,
        url: widget.url,
      });
    }
    setSelectedNetwork(null);
    setIsPopupOpen(false);
  };

  const handleLockToggle = (section: string) => {
    setLockStates((prev) => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev],
    }));
  };

  const isModule = profileMode === "module" && !isEditMode;

  // console.log("isOpen", isPopupOpen);

  return (
    <div className="">
      {/* Profile Section */}
      <div className="flex flex-col gap-3">
        {/* avatar section */}
        <div
          className={cn(
            "flex w-full items-center justify-between",
            isModule && "rounded-xl bg-lightGray p-3",
          )}
        >
          <input
            type="file"
            hidden
            accept="image/*"
            ref={fileInputRef}
            onChange={onFileChange}
          />

          {/* select picture */}
          <div
            className="card-social relative flex size-20 cursor-pointer items-center justify-center rounded-full"
            onClick={() => fileInputRef.current?.click()}
          >
            {/* avatar */}
            {preview ? (
              <img
                src={preview}
                alt="avatar"
                className="size-full rounded-full object-cover"
              />
            ) : (
              <img src={picture} alt="image icon" className="size-8" />
            )}
            {/* pen icon */}
            <div className="absolute bottom-0 right-0 flex size-6 cursor-pointer items-center justify-center rounded-full bg-electricPurple">
              <img src={pen} alt="pen icon" className="size-3" />
            </div>
          </div>

          {/* icon lock */}
          {isModule && (
            <div className="">
              <button onClick={() => handleLockToggle("avatar")}>
                <img
                  src={lockStates.avatar ? LockIcon : UnlockIcon}
                  alt={lockStates.avatar ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.avatar ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
        </div>

        {/* Application Title */}
        <div className={cn(isModule && "rounded-xl bg-lightGray p-3")}>
          {isModule && (
            <div className="flex w-full justify-end">
              <button onClick={() => handleLockToggle("title")}>
                <img
                  src={lockStates.title ? LockIcon : UnlockIcon}
                  alt={lockStates.title ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.title ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <BaseLabel
              title={
                isModule ? "Titre de l'application" : "Titre de la GloWave"
              }
            />

            <Controller
              name="title"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseInput
                    {...field}
                    type="text"
                    placeholder={
                      isModule
                        ? "Votre titre de l'application"
                        : "Titre de votre GloWave"
                    }
                    error={error?.message}
                    value={titleValue}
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

        {/* Bio Section */}
        <div className={cn(isModule && "rounded-xl bg-lightGray p-3")}>
          {isModule && (
            <div className="flex w-full justify-end">
              <button onClick={() => handleLockToggle("bio")}>
                <img
                  src={lockStates.bio ? LockIcon : UnlockIcon}
                  alt={lockStates.bio ? "lock" : "unlock"}
                  className={cn(
                    "size-6 rounded-sm p-[5px] transition-colors",
                    lockStates.bio ? "bg-LockRed" : "card-social",
                  )}
                />
              </button>
            </div>
          )}
          <div className="flex flex-col gap-1">
            <BaseLabel title="Bio" />
            <Controller
              name="bio"
              control={control}
              render={({ field, fieldState: { error } }) => (
                <>
                  <BaseTextarea
                    {...field}
                    placeholder={
                      isModule ? "Votre bio ici..." : "Votre bio ici..."
                    }
                    error={error?.message}
                    className="h-32"
                    maxLength={80}
                    value={bioValue}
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

        {/* Social Networks Section - Hidden in edit mode */}
        {!isEditMode && (
          <div className="mb-[30px] flex items-center gap-2 text-sm text-gray-400">
            <div
              className={cn(
                "flex w-full justify-between",
                isModule && "rounded-xl bg-lightGray p-3",
              )}
            >
              {selectedSocialNetworks.length > 0 ? (
                <div className="flex items-center gap-[10px]">
                  <div className="flex gap-3">
                    {selectedSocialNetworks.map((network) => (
                      <AppIcon
                        key={network.value}
                        src={network.icon}
                        // alt={network.name}
                        className="size-5"
                      />
                    ))}
                  </div>
                  <button
                    onClick={() => setIsPopupOpen(true)}
                    className={cn(isModule && "opacity-50")}
                  >
                    <img src={ButtonAdd} alt="ButtonAdd" className="size-5" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-[10px]">
                  Ajoutez vos réseaux sociaux
                  <button
                    onClick={() => setIsPopupOpen(true)}
                    className={cn(isModule && "opacity-50")}
                  >
                    <img src={ButtonAdd} alt="ButtonAdd" className="size-5" />
                  </button>
                </div>
              )}
              {isModule && (
                <div className="">
                  <button onClick={() => handleLockToggle("social")}>
                    <img
                      src={lockStates.social ? LockIcon : UnlockIcon}
                      alt={lockStates.social ? "lock" : "unlock"}
                      className={cn(
                        "size-6 rounded-sm p-[5px] transition-colors",
                        lockStates.social ? "bg-LockRed" : "card-social",
                      )}
                    />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Social Network Popup */}
        <SocialNetworkPopup
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
          onSelect={handleSocialNetworkSelect}
          selectedNetworks={selectedSocialNetworks.map(
            (network) => network.value,
          )}
        />

        {/* Information Social Popup */}
        {selectedNetwork && (
          <InformationSocialPopup
            selectedSocialMedia={selectedNetwork}
            onBackToCard={() => {
              setSelectedNetwork(null);
            }}
            onBackToRoot={() => {
              setSelectedNetwork(null);
              setIsPopupOpen(false);
            }}
            onWidgetAdded={handleSocialNetworkAdd}
          />
        )}
      </div>

      {/* Left right chevron */}
      <div className="mx-auto mb-16 flex w-fit items-center gap-2 rounded-full bg-darkGrape/50 p-1 sm:mb-0">
        <button className="flex size-7 items-center justify-center rounded-full">
          <img src={Right} alt="Right" className="size-3" />
        </button>
        <button className="flex size-7 items-center justify-center rounded-full">
          <img src={Cheveron} alt="cheveron" className="size-3" />
        </button>
      </div>
    </div>
  );
};

export default Profil;
