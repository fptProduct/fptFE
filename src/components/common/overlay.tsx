import { PropsWithChildren } from "react";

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
  return (
    <div
      className={cn(
        "fixed inset-0 z-40 flex h-full w-full cursor-default items-center justify-center bg-black/50",
        isOpen ? "flex" : "hidden",
        className,
      )}
      onClick={(e) => {
        e.stopPropagation();
        onClose();
      }}
    >
      {children}
    </div>
  );
};

export default Overlay;
