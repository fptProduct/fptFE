import { Checkbox } from "@/components/ui/checkbox";

interface CheckProps {
  title: string;
  icon?: string;
}
const Check = ({ title, icon }: CheckProps) => {
  return (
    <div className="flex items-center justify-between px-2 py-[6px]">
      <div className="flex items-center gap-[3px]">
        {icon && (
          <img src={icon} alt={`${title} - icon`} className="size-[14px]" />
        )}
        <span className="text-sm font-medium">{title}</span>
      </div>
      <Checkbox className="mt-1 size-[18px] rounded-[5px] bg-black" />
    </div>
  );
};

export default Check;
