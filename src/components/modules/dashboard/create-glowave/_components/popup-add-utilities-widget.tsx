import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import AppIcon from "@/components/app/app-icon";
import SocialMediaItem from "@/components/app/popup-gen-me/components/social-media-item";
import BaseInput from "@/components/common/base-input";

import { cn } from "@/lib/utils";
import { searchItems } from "@/utils/filter-search";

const SOCIAL_MEDIA = [
  { icon: "/assets/pdf-icon.svg#id", name: "PDF" },
  { icon: "/assets/instagram-icon.svg#id", name: "Instagram" },
  { icon: "/assets/facebook-icon.svg#id", name: "Facebook" },
  { icon: "/assets/calendly-icon.svg#id", name: "Calendly" },
  { icon: "/assets/uber-eats-icon.svg#id", name: "Uber Eats" },
  { icon: "/assets/youtube-icon.svg#id", name: "Youtube" },
  { icon: "/assets/x-icon.svg#id", name: "X" },
  { icon: "/assets/snapchat-icon.svg#id", name: "Snapchat" },
  { icon: "/assets/linkedin-icon.svg#id", name: "Linkedin" },
  { icon: "/assets/discord-icon.svg#id", name: "Discord" },
  { icon: "/assets/thread-icon.svg#id", name: "Threads" },
  { icon: "/assets/planity-icon.svg#id", name: "Planity" },
  { icon: "/assets/tiktok-icon.svg#id", name: "TikTok" },
  { icon: "/assets/aibnb-icon.svg#id", name: "Airbnb" },
  { icon: "/assets/avis-google-icon.svg#id", name: "Avis Google" },
  { icon: "/assets/whatsapp-icon.svg#id", name: "WhatsApp" },
  { icon: "/assets/pinterest-icon.svg#id", name: "Pinterest" },
  { icon: "/assets/teams-icon.svg#id", name: "Teams" },
  { icon: "/assets/slack-icon.svg#id", name: "Slack" },
  { icon: "/assets/doctolib-icon.svg#id", name: "Doctolib" },
  { icon: "/assets/simplybook-icon.svg#id", name: "SimplyBook" },
  { icon: "/assets/google-agenda-icon.svg#id", name: "Google Agenda" },
  { icon: "/assets/bien-ici-icon.svg#id", name: "Bien ici" },
  { icon: "/assets/se-loger-icon.svg#id", name: "Se Loger" },
  { icon: "/assets/booking-icon.svg#id", name: "Booking" },
  { icon: "/assets/deliveroo-icon.svg#id", name: "Deliveroo" },
  { icon: "/assets/just-eat-icon.svg#id", name: "Just Eat" },
  { icon: "/assets/the-fork-icon.svg#id", name: "The Fork" },
  { icon: "/assets/trustpilot-icon.svg#id", name: "Trustpilot" },
  { icon: "/assets/telephone-icon.svg#id", name: "Téléphone" },
  { icon: "/assets/mail-icon.svg#id", name: "Mail" },
  { icon: "/assets/google-maps-icon.svg#id", name: "Google Maps" },
  { icon: "/assets/app-store-icon.svg#id", name: "App Store" },
  { icon: "/assets/google-play-icon.svg#id", name: "Google Play" },
  { icon: "/assets/dropbox-icon.svg#id", name: "Dropbox" },
  { icon: "/assets/google-drive-icon.svg#id", name: "Google drive" },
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
  const [search, setSearch] = useState("");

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

  const filteredItems = searchItems(SOCIAL_MEDIA, search);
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
              onChange={(e) => {
                field.onChange(e);
                setSearch(e.target.value);
              }}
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
          {filteredItems.map((item, index) => (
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
