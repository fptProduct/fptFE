import { PropsWithChildren } from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

interface OverlayProps extends PropsWithChildren {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

const Overlay = ({
  isOpen,
  onClose,
  className = "",
  children,
}: OverlayProps) => {
  if (!isOpen) return null;

  return createPortal(
    <div
      className={cn(
        "fixed inset-0 z-[9999] flex h-full w-full cursor-default items-center justify-center bg-black/50",
        className,
      )}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      {children}
    </div>,
    document.body,
  );
};

export default Overlay;
