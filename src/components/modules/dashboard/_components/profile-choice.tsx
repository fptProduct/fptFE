import { Link } from "react-router-dom";

import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface ProfileChoiceProps {
  icon: string;
  title: string;
  to: string;
  className?: string;
  onClick?: () => void;
}

const ProfileChoice = ({
  icon,
  title,
  to,
  className = "",
  onClick,
}: ProfileChoiceProps) => {
  return (
    <Link
      to={to}
      className={cn(
        "flex w-full cursor-pointer items-center justify-between gap-4",
        className,
      )}
      onClick={onClick}
    >
      <div className="flex items-center gap-4">
        <div className="flex items-center justify-center text-lavenderGray">
          <AppIcon src={icon} width={18} height={18} />
        </div>
        <p className="text-base font-medium text-white">{title}</p>
      </div>
      <div>
        <AppIcon src="/assets/chevron-icon.svg#id" width={7} height={14} />
      </div>
    </Link>
  );
};

export default ProfileChoice;
