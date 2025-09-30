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
        "flex items-center justify-center gap-1 rounded-full border-2 px-2 py-1 text-base font-medium transition-all duration-200 focus-visible:outline-none sm:gap-2 sm:px-3 sm:py-1.5 md:py-[6px]",
        isActive
          ? "border-lightGray bg-lightGray text-white"
          : "border-transparent bg-transparent text-lavenderGray hover:bg-lightGray hover:text-white",
        className,
      )}
    >
      <div className="flex items-center gap-1 sm:gap-2">
        {icon && (
          <img
            src={icon}
            alt="icon"
            className={cn(
              "size-3.5 transition-all duration-200 sm:size-4",
              iconClassName,
              isActive ? "brightness-125 contrast-125" : "opacity-50",
            )}
          />
        )}
        <span className="whitespace-nowrap">{children}</span>
      </div>
    </button>
  );
};

export default ButtonNavigate;
