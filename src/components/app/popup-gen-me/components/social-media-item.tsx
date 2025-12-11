import { cn } from "@/lib/utils";

interface SocialMediaItemProps {
  icon: string;
  name?: string;
  className?: string;
  classNameContent?: string;
  widthIcon?: number;
  heightIcon?: number;
}
const SocialMediaItem = ({
  icon,
  name,
  className = "",
  classNameContent = "",
  widthIcon = 44,
  heightIcon = 44,
}: SocialMediaItemProps) => {
  return (
    <div
      className={cn(
        "flex h-[85px] w-[100px] cursor-pointer flex-col items-center justify-center gap-[2px] rounded-xl bg-charcoalPurple",
        className,
      )}
    >
      <img src={icon} width={widthIcon} height={heightIcon} alt={name} />
      {name && (
        <p className={cn("text-sm font-medium", classNameContent)}>{name}</p>
      )}
    </div>
  );
};

export default SocialMediaItem;
