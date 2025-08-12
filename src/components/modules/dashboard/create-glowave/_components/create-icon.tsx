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
interface CreateIconProps {
  onClose?: () => void;
  onIconSelect?: (icon: string) => void;
}

const CreateIcon = ({ onClose, onIconSelect }: CreateIconProps) => {
  const { control } = useForm();

  const handleIconClick = (icon: string) => {
    onIconSelect?.(icon);
  };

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

      <div className="no-scrollbar mt-4 max-h-[400px] overflow-y-auto">
        <div className="xs:grid-cols-2 grid grid-cols-3 gap-3 sm:grid-cols-4">
          {SOCIAL_MEDIA.map((item, index) => (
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
