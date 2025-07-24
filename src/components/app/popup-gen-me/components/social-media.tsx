import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import { cn } from "@/lib/utils";

import SocialMediaItem from "./social-media-item";

const SOCIAL_MEDIA = [
  {
    icon: "/src/assets/instagram-icon.svg",
    name: "Instagram",
  },
  {
    icon: "/src/assets/facebook-icon.svg",
    name: "Facebook",
  },
  {
    icon: "/src/assets/x-icon.svg",
    name: "X",
  },
  {
    icon: "/src/assets/tiktok-icon.svg",
    name: "Tiktok",
  },
  {
    icon: "/src/assets/linkedin-icon.svg",
    name: "Linkedin",
  },
  {
    icon: "/src/assets/snapchat-icon.svg",
    name: "Snapchat",
  },
  {
    icon: "/src/assets/youtube-icon.svg",
    name: "YouTube",
  },
  {
    icon: "/src/assets/thread-icon.svg",
    name: "Thread",
  },
  {
    icon: "/src/assets/whatsapp-icon.svg",
    name: "WhatsApp",
  },
  {
    icon: "/src/assets/discord-icon.svg",
    name: "Discord",
  },
  {
    icon: "/src/assets/pinterest-icon.svg",
    name: "Pinterest",
  },
  {
    icon: "/src/assets/teams-icon.svg",
    name: "Team",
  },
  {
    icon: "/src/assets/slack-icon.svg",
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
        className="mt-8 rounded-[12px] px-5 py-2 md:mt-[60px]"
        onClick={onNext}
        disabled={selected.length === 0}
      />
    </div>
  );
};

export default SocialMedia;
