import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import SocialMediaItem from "@/components/app/popup-gen-me/components/social-media-item";
import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";

const SOCIAL_MEDIA = [
  { icon: "/assets/pdf-icon.svg", name: "PDF" },
  { icon: "/assets/instagram-icon.svg", name: "Instagram" },
  { icon: "/assets/facebook-icon.svg", name: "Facebook" },
  { icon: "/assets/calendly-icon.svg", name: "Calendly" },
  { icon: "/assets/uber-eats-icon.svg", name: "Uber Eats" },
  { icon: "/assets/youtube-icon.svg", name: "Youtube" },
  { icon: "/assets/x-icon.svg", name: "X" },
  { icon: "/assets/snapchat-icon.svg", name: "Snapchat" },
  { icon: "/assets/linkedin-icon.svg", name: "Linkedin" },
  { icon: "/assets/discord-icon.svg", name: "Discord" },
  { icon: "/assets/thread-icon.svg", name: "Threads" },
  { icon: "/assets/planity-icon.svg", name: "Planity" },
  { icon: "/assets/tiktok-icon.svg", name: "TikTok" },
  { icon: "/assets/aibnb-icon.svg", name: "Airbnb" },
  { icon: "/assets/avis-google-icon.svg", name: "Avis Google" },
  { icon: "/assets/whatsapp-icon.svg", name: "WhatsApp" },
  { icon: "/assets/pinterest-icon.svg", name: "Pinterest" },
  { icon: "/assets/teams-icon.svg", name: "Teams" },
  { icon: "/assets/slack-icon.svg", name: "Slack" },
  { icon: "/assets/doctolib-icon.svg", name: "Doctolib" },
  { icon: "/assets/simplybook-icon.svg", name: "SimplyBook" },
  { icon: "/assets/google-agenda-icon.svg", name: "Google Agenda" },
  { icon: "/assets/bien-ici-icon.svg", name: "Bien ici" },
  { icon: "/assets/se-loger-icon.svg", name: "Se Loger" },
  { icon: "/assets/booking-icon.svg", name: "Booking" },
  { icon: "/assets/deliveroo-icon.svg", name: "Deliveroo" },
  { icon: "/assets/just-eat-icon.svg", name: "Just Eat" },
  { icon: "/assets/the-fork-icon.svg", name: "The Fork" },
  { icon: "/assets/trustpilot-icon.svg", name: "Trustpilot" },
  { icon: "/assets/telephone-icon.svg", name: "Téléphone" },
  { icon: "/assets/mail-icon.svg", name: "Mail" },
  { icon: "/assets/google-maps-icon.svg", name: "Google Maps" },
  { icon: "/assets/app-store-icon.svg", name: "App Store" },
  { icon: "/assets/google-play-icon.svg", name: "Google Play" },
  { icon: "/assets/dropbox-icon.svg", name: "Dropbox" },
  { icon: "/assets/google-drive-icon.svg", name: "Google drive" },
];

interface PopupAddUtilitiesWidgetProps {
  onClose: () => void;
  onSocialMediaSelect?: (social: { icon: string; name: string }) => void;
}

const PopupAddUtilitiesWidget = ({
  onClose,
  onSocialMediaSelect,
}: PopupAddUtilitiesWidgetProps) => {
  const { control } = useForm();
  const [selected, setSelected] = useState<string | null>(null);

  const handleSelect = (itemName: string) => {
    setSelected(itemName);
    if (onSocialMediaSelect) {
      const selectedItem = SOCIAL_MEDIA.find((item) => item.name === itemName);
      if (selectedItem) {
        onSocialMediaSelect(selectedItem);
        onClose();
      }
    }
  };
  return (
    <div className="background-card card-border-3 rounded-xl p-6 backdrop-blur-[60px] backdrop-filter">
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          Ajouter vos widgets
        </p>
        <button
          className="rounded-[5px] bg-white/10 p-[2px] text-gray-400"
          onClick={onClose}
        >
          <AppIcon src="/assets/Close.svg" width={18} height={18} />
        </button>
      </div>
      <div className="my-[25px] w-full">
        <Controller
          control={control}
          name="search"
          render={({ field }) => (
            <BaseInput
              {...field}
              className="h-[38px]"
              placeholder="Rechercher"
              icon={
                <AppIcon src="/assets/search-icon.svg" width={18} height={18} />
              }
            />
          )}
        />
      </div>
      <p className="text-base font-medium leading-[100%]">Widget prédéfini</p>
      <div className="no-scrollbar mt-4 max-h-[400px] overflow-y-auto pr-2">
        <div className="grid-col-1 grid gap-x-12 sm:grid-cols-2">
          {SOCIAL_MEDIA.map((item, index) => (
            <div
              key={index}
              onClick={() => handleSelect(item.name)}
              className="card-border-2 group mb-3 cursor-pointer rounded-xl py-1 pl-1 pr-2 hover:bg-white/10"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-[15px]">
                  <SocialMediaItem
                    icon={item.icon}
                    className={cn(
                      "card-social h-20 w-20 shrink-0 cursor-pointer text-lavenderGray transition-all duration-200",
                      selected === item.name,
                    )}
                  />
                  <span className="mt-[5px] text-base font-medium text-white">
                    {item.name}
                  </span>
                </div>
                <span className="rounded-lg p-2 text-sm text-lightPurple transition-colors duration-200 group-hover:bg-white/10">
                  Ajouter
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PopupAddUtilitiesWidget;
