import React from "react";

import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface ButtonNavigateProps {
  onClick?: () => void;
  isActive?: boolean;
  children: React.ReactNode;
  className?: string;
  classNameContent?: string;
  icon?: string;
  widthIcon?: number;
  heightIcon?: number;
}

const ButtonNavigate = ({
  onClick,
  isActive = false,
  children,
  className,
  classNameContent,
  icon,
  widthIcon = 18,
  heightIcon = 18,
}: ButtonNavigateProps) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex items-center justify-center gap-1 rounded-full border-2 px-2 py-1 text-base font-medium transition-all duration-200 focus-visible:outline-none sm:gap-2 sm:px-3 sm:py-1.5 md:py-[6px]",
        className,
        isActive
          ? "border-lightGray bg-lightGray text-white"
          : "border-transparent bg-transparent hover:bg-lightGray hover:text-white",
      )}
    >
      <div
        className={cn(
          "flex items-center gap-1 hover:text-white sm:gap-2",
          classNameContent,
        )}
      >
        {icon &&
          (icon.includes("#") ? (
            <AppIcon
              src={icon}
              className={cn(
                "transition-all duration-200",
                isActive && "brightness-125 contrast-125",
              )}
              width={widthIcon}
              height={heightIcon}
            />
          ) : (
            <img
              src={icon}
              alt=""
              width={widthIcon}
              height={heightIcon}
              className={cn(
                "transition-all duration-200",
                isActive && "brightness-125 contrast-125",
              )}
            />
          ))}
        <span className="whitespace-nowrap">{children}</span>
      </div>
    </button>
  );
};

export default ButtonNavigate;
