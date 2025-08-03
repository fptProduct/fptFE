import { ButtonHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

import { Spinner } from "../loading";

import s from "./index.module.css";

interface CommonButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  className?: string;
  classNameContent?: string;
  variant?: "primary" | "secondary" | "destructive" | "quaternary";
  children?: React.ReactNode;
}

const CommonButton = ({
  isLoading = false,
  className,
  classNameContent,
  disabled,
  variant = "primary",
  children,
  ...props
}: CommonButtonProps) => {
  return (
    <button
      className={cn(
        "relative rounded-[12px] text-base font-normal leading-[calc(22/16)] text-white transition-all duration-300",
        "disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && s.Primary,
        variant === "secondary" && s.Secondary,
        variant === "destructive" &&
          "bg-negatif-700 px-5 py-2 hover:bg-negatif-500",
        variant === "quaternary" && s.Quaternary,
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      <span
        className={cn(
          s.Content,
          "inline-flex w-full items-center justify-center gap-2",
          variant === "primary" && "px-[17px] py-[5px]",
          variant === "secondary" && "px-[18px] py-[6px]",
          variant === "quaternary" && "px-[19px] py-[7px]",
          classNameContent,
        )}
      >
        {isLoading ? (
          <div className="absolute inset-0 flex-center">
            <Spinner size={20} className="text-white" />
          </div>
        ) : null}
        {isLoading ? <>&nbsp;</> : children}
      </span>
    </button>
  );
};

export default CommonButton;
