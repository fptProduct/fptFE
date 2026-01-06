import { Checkbox } from "@/components/ui/checkbox";

interface CheckProps {
  title: string;
  icon?: string;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
const Check = ({ title, icon, checked, onCheckedChange }: CheckProps) => {
  return (
    <div className="flex items-center justify-between px-2 py-[6px]">
      <div className="flex items-center gap-[3px]">
        {icon && (
          <img src={icon} alt={`${title} - icon`} className="size-[14px]" />
        )}
        <span className="break-words text-sm font-medium">{title}</span>
      </div>
      <Checkbox
        className="mt-1 size-[18px] rounded-[5px] bg-black"
        checked={!!checked}
        onCheckedChange={(val) => onCheckedChange?.(val === true)}
      />
    </div>
  );
};

export default Check;
