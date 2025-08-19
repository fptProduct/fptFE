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
interface CreateIconProps {
  onClose?: () => void;
  onIconSelect?: (icon: string) => void;
}

const CreateIcon = ({ onClose, onIconSelect }: CreateIconProps) => {
  const { control } = useForm();

  const handleIconClick = (icon: string) => {
    onIconSelect?.(icon);
  };

  const [search, setSearch] = useState("");

  const filteredItems = searchItems(SOCIAL_MEDIA, search);

  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-base font-medium leading-[100%]">
          Ajouter une icône
        </p>
        <button
          className="card-social rounded-[5px] p-[2px] text-gray-400"
          onClick={onClose}
        >
          <AppIcon src="/assets/Close.svg#id" width={18} height={18} />
        </button>
      </div>

      <div className="my-[25px] w-full">
        <Controller
          control={control}
          name="search"
          render={({ field }) => (
            <BaseInput
              {...field}
              onChange={(e) => setSearch(e.target.value)}
              className="h-[38px]"
              placeholder="Rechercher"
              icon={
                <AppIcon
                  src="/assets/search-icon.svg#id"
                  width={18}
                  height={18}
                />
              }
            />
          )}
        />
      </div>

      <div className="no-scrollbar mt-4 max-h-[400px] overflow-y-auto">
        <div className="xs:grid-cols-2 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              onClick={() => handleIconClick(item.icon)}
              className="flex items-center justify-center"
            >
              <SocialMediaItem
                icon={item.icon}
                className={cn(
                  "card-social h-20 w-20 cursor-pointer border border-transparent text-lavenderGray transition-all duration-300 ease-in-out hover:border-blueViolet",
                )}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CreateIcon;
