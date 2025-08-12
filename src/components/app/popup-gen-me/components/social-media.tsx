import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import { cn } from "@/lib/utils";

import SocialMediaItem from "./social-media-item";

const SOCIAL_MEDIA = [
  {
    icon: "/assets/instagram-icon.svg#id",
    name: "Instagram",
  },
  {
    icon: "/assets/facebook-icon.svg#id",
    name: "Facebook",
  },
  {
    icon: "/assets/x-icon.svg#id",
    name: "X",
  },
  {
    icon: "/assets/tiktok-icon.svg#id",
    name: "Tiktok",
  },
  {
    icon: "/assets/linkedin-icon.svg#id",
    name: "Linkedin",
  },
  {
    icon: "/assets/snapchat-icon.svg#id",
    name: "Snapchat",
  },
  {
    icon: "/assets/youtube-icon.svg#id",
    name: "YouTube",
  },
  {
    icon: "/assets/thread-icon.svg#id",
    name: "Thread",
  },
  {
    icon: "/assets/whatsapp-icon.svg#id",
    name: "WhatsApp",
  },
  {
    icon: "/assets/discord-icon.svg#id",
    name: "Discord",
  },
  {
    icon: "/assets/pinterest-icon.svg#id",
    name: "Pinterest",
  },
  {
    icon: "/assets/teams-icon.svg#id",
    name: "Team",
  },
  {
    icon: "/assets/slack-icon.svg#id",
    name: "Slack",
  },
];

export interface SocialMediaItemType {
  name: string;
  icon: string;
}

interface SocialMediaProps {
  selected: SocialMediaItemType[];
  setSelected: (selected: SocialMediaItemType[]) => void;
  onNext: () => void;
}
const SocialMedia = ({ selected, setSelected, onNext }: SocialMediaProps) => {
  const handleSelect = (item: SocialMediaItemType) => {
    const exists = selected.some((s) => s.name === item.name);
    if (exists) {
      setSelected(selected.filter((s) => s.name !== item.name));
    } else {
      setSelected([...selected, item]);
    }
  };
  return (
    <div className="mx-auto mt-[68px] flex max-w-[572px] flex-col items-center px-[32px] md:mt-[15px] md:px-[12px]">
      <TitleCommon
        title="Où vous suivre ?"
        className="text-center text-[34px] font-bold leading-none md:text-5xl"
      />
      <p className="mt-[10px] text-sm font-medium text-lavenderGray">
        Vous pourrez les modifier à tout moment.
      </p>
      <div className="mt-[30px] flex w-full flex-wrap justify-center gap-[12px]">
        {SOCIAL_MEDIA.map((item, index) => (
          <div key={index} onClick={() => handleSelect(item)}>
            <SocialMediaItem
              icon={item.icon}
              name={item.name}
              className={cn(
                "cursor-pointer",
                selected.some((s) => s.name === item.name) &&
                  "border-2 border-blueViolet",
              )}
            />
          </div>
        ))}
      </div>
      <ButtonPrimary
        title="Continuer"
        className="mb-10 mt-8 rounded-xl px-5 py-2 md:mb-0 md:mt-[60px]"
        onClick={onNext}
        disabled={selected.length === 0}
      />
    </div>
  );
};

export default SocialMedia;
