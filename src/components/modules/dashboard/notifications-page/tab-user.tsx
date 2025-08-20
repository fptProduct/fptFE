import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface TabUserProps {
  className?: string;
  quantity: number;
}

const TabUser = ({ className = "", quantity }: TabUserProps) => {
  return (
    <div
      className={cn(
        "flex h-6 items-center justify-center gap-1 rounded-2xl border border-lavenderGray p-2 text-lavenderGray",
        className,
      )}
    >
      <AppIcon src="/assets/user-icon.svg#id" width={14} height={16} />
      <span className="text-sm font-medium">{quantity}</span>
    </div>
  );
};

export default TabUser;
