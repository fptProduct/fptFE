import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import SocialMediaItem from "@/components/app/popup-gen-me/components/social-media-item";
import BaseInput from "@/components/common/base-input";
import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";

const SOCIAL_MEDIA = [
  { icon: "/assets/instagram-icon.svg", name: "Instagram" },
  { icon: "/assets/facebook-icon.svg", name: "Facebook" },
  { icon: "/assets/x-icon.svg", name: "X" },
  { icon: "/assets/tiktok-icon.svg", name: "Tiktok" },
  { icon: "/assets/linkedin-icon.svg", name: "Linkedin" },
  { icon: "/assets/snapchat-icon.svg", name: "Snapchat" },
  { icon: "/assets/youtube-icon.svg", name: "YouTube" },
  { icon: "/assets/thread-icon.svg", name: "Thread" },
  { icon: "/assets/whatsapp-icon.svg", name: "WhatsApp" },
  { icon: "/assets/discord-icon.svg", name: "Discord" },
  { icon: "/assets/pinterest-icon.svg", name: "Pinterest" },
  { icon: "/assets/teams-icon.svg", name: "Team" },
  { icon: "/assets/slack-icon.svg", name: "Slack" },
];

const WidgetPage = () => {
  const { control } = useForm();
  const [selected, setSelected] = useState<string | null>(null);
  const [showCard, setShowCard] = useState(false);

  const handleSelect = (itemName: string) => {
    setSelected(itemName);
  };

  return (
    <div className="relative min-h-[700px] overflow-hidden">
      {/* Form */}
      <div
        className={cn(
          "absolute w-full transition-opacity duration-500 ease-in-out",
          showCard ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        <CommonButton className="w-full" onClick={() => setShowCard(true)}>
          <AppIcon src="/assets/plus-icon.svg" width={12} height={12} />
          <span>Ajouter</span>
        </CommonButton>

        <div className="mt-6 flex flex-col items-center justify-center">
          <AppIcon
            src="/assets/logo.svg"
            width={70}
            height={70}
            className="mt-4"
          />
          <p className="text-md mt-2 font-medium text-lavenderGray">
            Ajouter vos widgets
          </p>
        </div>
      </div>

      {/* Card */}
      <div
        className={cn(
          "input-gradient input-border absolute w-full rounded-xl border p-5 backdrop-blur-sm transition-opacity duration-500 ease-in-out",
          showCard
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0",
        )}
      >
        <div className="flex items-center justify-between">
          <p className="text-md font-medium text-white">Ajouter vos widgets</p>
          <button
            className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
            onClick={() => setShowCard(false)}
          >
            <AppIcon src="/assets/Close.svg" width={18} height={18} />
          </button>
        </div>

        <div className="my-[25px]">
          <Controller
            control={control}
            name="search"
            render={({ field }) => (
              <BaseInput
                {...field}
                className="h-[38px] w-full md:w-[459px]"
                placeholder="Rechercher"
                icon={
                  <AppIcon
                    src="/assets/search-icon.svg"
                    width={18}
                    height={18}
                  />
                }
              />
            )}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <p className="text-md font-medium text-white">Widget prédéfini</p>
            <div className="flex items-center gap-2">
              <AppIcon src="/assets/arrow-left-1.svg" width={9} height={7} />
              <AppIcon src="/assets/arrow-right-1.svg" width={9} height={7} />
            </div>
          </div>

          <div className="my-3 flex w-full flex-wrap justify-center gap-[12px]">
            {SOCIAL_MEDIA.map((item, index) => (
              <div key={index} onClick={() => handleSelect(item.name)}>
                <SocialMediaItem
                  icon={item.icon}
                  className={cn(
                    "h-20 w-20 cursor-pointer",
                    selected === item.name && "border-2 border-blueViolet",
                  )}
                />
                <span className="mt-[5px] text-xs font-medium text-lavenderGray flex-center">
                  {item.name}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-end gap-1">
            <p className="text-sm font-medium text-lightPurple">
              Voir tous les widgets
            </p>
            <AppIcon
              src="/assets/chevron-right-purple.svg"
              width={7}
              height={14}
            />
          </div>

          <div className="mt-[30px]">
            <p className="text-base font-medium text-white">
              Widget personnalisé
            </p>
            <CommonButton variant="secondary" className="mt-3 w-full">
              <AppIcon src="/assets/pencil-icon.svg" width={18} height={18} />
              <span>Créer votre widget</span>
            </CommonButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WidgetPage;
