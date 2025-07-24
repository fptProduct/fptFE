import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface SocialMediaItemProps {
  icon: string;
  name?: string;
  className?: string;
  widthIcon?: number;
  heightIcon?: number;
}
const SocialMediaItem = ({
  icon,
  name,
  className = "",
  widthIcon = 44,
  heightIcon = 44,
}: SocialMediaItemProps) => {
  return (
    <div
      className={cn(
        "flex h-[85px] w-[100px] cursor-pointer flex-col items-center justify-center gap-[2px] rounded-[12px] bg-charcoalPurple",
        className,
      )}
    >
      <AppIcon src={icon} width={widthIcon} height={heightIcon} />
      {name && <p className="text-sm font-medium">{name}</p>}
    </div>
  );
};

export default SocialMediaItem;
