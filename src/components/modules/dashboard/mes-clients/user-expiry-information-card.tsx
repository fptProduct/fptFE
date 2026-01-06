import toast from "react-hot-toast";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { cn } from "@/lib/utils";

interface UserExpiryInformationCardProps {
  name: string;
  date: string;
  userId: string;
  expiredAt: string;
}

interface ExpiryStatus {
  text: string;
  backgroundColor: string;
  textColor: string;
}

const getExpiryStatus = (expiredAt: string): ExpiryStatus => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const expiryDate = new Date(expiredAt);
  expiryDate.setHours(0, 0, 0, 0);

  const diffTime = expiryDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    const daysExpired = Math.abs(diffDays);
    const dayText = daysExpired >= 2 ? "jours" : "jour";
    return {
      text: `Expiré depuis ${daysExpired} ${dayText}`,
      backgroundColor: "bg-rose",
      textColor: "text-rose",
    };
  } else if (diffDays === 0) {
    return {
      text: "Expiré aujourd'hui",
      backgroundColor: "bg-rose",
      textColor: "text-rose",
    };
  } else {
    const dayText = diffDays >= 2 ? "jours" : "jour";
    return {
      text: `Expire dans ${diffDays} ${dayText}`,
      backgroundColor: "bg-orangeYellow",
      textColor: "text-orangeYellow",
    };
  }
};

const UserExpiryInformationCard = ({
  name,
  date,
  userId,
  expiredAt,
}: UserExpiryInformationCardProps) => {
  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  const expiryStatus = getExpiryStatus(expiredAt);

  return (
    <div className="card-border-2 flex items-center justify-start rounded-[22px] border border-[#FFFFFF1A] px-4 py-3 text-white sm:justify-between">
      {/* Left: Avatar + Info */}
      <div className="flex items-center gap-3">
        <Avatar className="size-9">
          <AvatarFallback className="bg-electricPurple text-lg font-medium text-black">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="mr-[5px]">
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs font-medium text-lavenderGray">{date}</p>
          <button
            className="flex cursor-pointer items-center gap-1 text-xs text-lavenderGray"
            onClick={() => {
              navigator.clipboard.writeText(userId);
              toast.success("ID copié");
            }}
          >
            <span>{userId}</span>
            <img src="/assets/save-icon.svg" alt="copy" className="size-3" />
          </button>
        </div>
      </div>
      {/* Right: Status */}
      <div className="flex min-w-[142px] items-center gap-[6px] text-sm font-medium">
        <span
          className={cn(
            "h-[6px] w-[6px] rounded-full",
            expiryStatus.backgroundColor,
          )}
        />
        <p className={expiryStatus.textColor}>{expiryStatus.text}</p>
      </div>
    </div>
  );
};

export default UserExpiryInformationCard;
