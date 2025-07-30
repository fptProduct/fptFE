import React from "react";

import { cn } from "@/lib/utils";

interface ButtonNavigateProps {
  onClick?: () => void;
  isActive?: boolean;
  children: React.ReactNode;
  className?: string;
  icon?: string;
  iconClassName?: string;
}

const ButtonNavigate: React.FC<ButtonNavigateProps> = ({
  onClick,
  isActive = false,
  children,
  className,
  icon,
  iconClassName,
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border-2 px-2 py-1.5 text-sm font-medium transition-all duration-200 focus-visible:outline-none md:px-3 md:py-[6px] md:text-base",
        isActive
          ? "border-lightGray bg-lightGray text-white"
          : "border-transparent bg-transparent text-lavenderGray",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        {icon && (
          <img
            src={icon}
            alt="icon"
            className={cn(
              "size-4 transition-all duration-200",
              iconClassName,
              isActive ? "brightness-125 contrast-125" : "opacity-50",
            )}
          />
        )}
        {children}
      </div>
    </button>
  );
};

export default ButtonNavigate;
