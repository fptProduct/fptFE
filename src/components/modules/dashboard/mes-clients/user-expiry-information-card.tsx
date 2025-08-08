import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { cn } from "@/lib/utils";

interface UserExpiryInformationCardProps {
  avatar: string;
  name: string;
  birthday: string;
  code: string;
  expire: string;
  statusColor?: "orange" | "red";
}

const UserExpiryInformationCard = ({
  avatar,
  name,
  birthday,
  code,
  expire,
  statusColor = "orange",
}: UserExpiryInformationCardProps) => {
  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  return (
    <div className="card-border-2 flex items-center justify-start rounded-[18px] px-4 py-3 text-white sm:justify-between">
      {/* Left: Avatar + Info */}
      <div className="flex items-center gap-3">
        <Avatar className="size-9">
          <AvatarImage src={avatar} alt={name || "User"} />
          <AvatarFallback className="bg-electricPurple text-lg font-medium text-black">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="mr-[5px]">
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs font-medium text-lavenderGray">{birthday}</p>
          <div className="flex items-center gap-1 text-xs text-lavenderGray">
            <span>{code}</span>
            <img src="/assets/save-icon.svg" alt="copy" className="size-3" />
          </div>
        </div>
      </div>
      {/* Right: Status */}
      <div className="flex min-w-[142px] items-center gap-[6px] text-sm font-medium">
        <span
          className={cn(
            "h-[6px] w-[6px] rounded-full",
            statusColor === "orange" && "bg-orangeYellow",
            statusColor === "red" && "bg-rose",
          )}
        />
        <p
          className={cn(
            statusColor === "orange" && "text-orangeYellow",
            statusColor === "red" && "text-rose",
          )}
        >
          {expire}
        </p>
      </div>
    </div>
  );
};

export default UserExpiryInformationCard;
