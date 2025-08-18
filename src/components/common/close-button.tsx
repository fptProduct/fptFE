import { cn } from "@/lib/utils";

import AppIcon from "../app/app-icon";

interface CloseButtonProps {
  onClose?: () => void;
  className?: string;
}
const CloseButton = ({ onClose, className = "" }: CloseButtonProps) => {
  return (
    <div
      className={cn(
        "flex size-[18px] cursor-pointer items-center justify-center rounded bg-charcoalPurple",
        className,
      )}
      onClick={onClose}
    >
      <AppIcon src="/assets/close-2.svg#id" width={14} height={14} />
    </div>
  );
};

export default CloseButton;
