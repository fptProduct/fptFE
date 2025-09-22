import CardAccount from "@/components/common/card-account";
import { Switch } from "@/components/ui/switch";

interface CardManageNotificationProps {
  className?: string;
  title: string;
  desc: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}
const CardManageNotification = ({
  title,
  desc,
  checked,
  onChange,
}: CardManageNotificationProps) => {
  return (
    <CardAccount className="items-center justify-between">
      <div className="w-[280px]">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs font-medium text-lavenderGray">{desc}</p>
      </div>
      <Switch
        className="h-4 w-[28px]"
        checked={checked}
        onCheckedChange={onChange}
      />
    </CardAccount>
  );
};

export default CardManageNotification;
