import CardAccount from "@/components/common/card-account";
import ModifyButton from "@/components/common/modify-button";

import { cn } from "@/lib/utils";

interface ProfileCardProps {
  className?: string;
  classNameContent?: string;
  title?: string;
  desc?: string;
  onClick?: () => void;
}
const ProfileCard = ({
  className = "",
  classNameContent = "",
  title,
  desc,
  onClick,
}: ProfileCardProps) => {
  return (
    <CardAccount className={className}>
      <div className={cn("flex-1", classNameContent)}>
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs font-medium text-lavenderGray">{desc}</p>
      </div>
      <ModifyButton title="Modifier" onModify={onClick} />
    </CardAccount>
  );
};

export default ProfileCard;
