import { ChangeEvent, forwardRef, useState } from "react";

import { cn } from "@/lib/utils";

import AppIcon from "../app/app-icon";
import { Input } from "../ui/input";

interface BaseInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: string | React.ReactNode;
  className?: string;
  classNameInput?: string;
  classNameIcon?: string;
  error?: string;
  isShowClear?: boolean;
  setValue?: (name: string, value: string) => void;
  card?: boolean;
  leftIcon?: React.ReactNode;
}

const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>((props, ref) => {
  const {
    type = "text",
    value,
    icon,
    className = "",
    classNameInput = "",
    classNameIcon = "",
    error,
    name,
    setValue,
    isShowClear = true,
    leftIcon,
  } = props;
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => {
    if (setValue && name) {
      setValue(name, "");
    }
    props.onChange?.({
      target: { value: "", name: name || "" },
      currentTarget: { value: "", name: name || "" },
    } as ChangeEvent<HTMLInputElement>);
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  return (
    <>
      <div
        className={cn("input-gradient relative h-[35px] rounded-xl", className)}
      >
        {leftIcon && (
          <div className="absolute left-[10px] top-1/2 -translate-y-1/2">
            {leftIcon}
          </div>
        )}
        <Input
          {...props}
          ref={ref}
          type={type === "password" && showPassword ? "text" : type}
          className={cn(
            "input-border h-full w-full border py-[10px] pl-4 pr-10 text-base font-medium text-white inherit-rounded placeholder:font-medium placeholder:text-[#FFFFFF73] focus:border-blueViolet focus:outline-none",
            error && "border-crimsonRed focus:border-crimsonRed",
            leftIcon && "pl-[39px]",
            classNameInput,
          )}
          value={value}
        />
        {isShowClear && !value && icon && type !== "password" && (
          <div
            className={cn(
              "absolute right-[10px] top-1/2 -translate-y-1/2 text-lg",
              classNameIcon,
            )}
          >
            {icon}
          </div>
        )}
        {!isShowClear && value && icon && type !== "password" && (
          <div className="absolute right-[10px] top-1/2 -translate-y-1/2 text-lg">
            {icon}
          </div>
        )}
        {type === "password" && (
          <span
            className="absolute right-[10px] top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={toggleShowPassword}
          >
            {showPassword ? (
              <AppIcon src="/assets/eye-icon.svg#id" />
            ) : (
              <AppIcon src="/assets/hide-eye-icon.svg#id" />
            )}
          </span>
        )}
        {type === "text" && value && isShowClear && (
          <span
            className="absolute right-[10px] top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={handleClear}
          >
            <AppIcon src="/assets/close-icon.svg#id" />
          </span>
        )}
      </div>
      {error && <p className="mt-1 text-sm font-medium text-rose">{error}</p>}
    </>
  );
});

export default BaseInput;
