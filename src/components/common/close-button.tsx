import { cn } from "@/lib/utils";

import AppIcon from "../app/app-icon";

interface CloseButtonProps {
  onClose?: () => void;
  className?: string;
  classNameContent?: string;
}
const CloseButton = ({
  onClose,
  className = "",
  classNameContent = "",
}: CloseButtonProps) => {
  return (
    <div
      className={cn(
        "flex size-[18px] cursor-pointer items-center justify-center rounded bg-charcoalPurple",
        className,
      )}
      onClick={onClose}
    >
      <div className={cn("text-lavenderGray", classNameContent)}>
        <AppIcon src="/assets/close-2.svg#id" width={14} height={14} />
      </div>
    </div>
  );
};

export default CloseButton;
