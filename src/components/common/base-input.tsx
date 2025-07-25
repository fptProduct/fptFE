import { ChangeEvent, forwardRef, useState } from "react";

import { cn } from "@/lib/utils";

import AppIcon from "../app/app-icon";
import { Input } from "../ui/input";

interface BaseInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: string | React.ReactNode;
  className?: string;
  error?: string;
  isShowClear?: boolean;
  setValue?: (name: string, value: string) => void;
}

const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>((props, ref) => {
  const {
    type = "text",
    value,
    icon,
    className = "",
    error,
    name,
    setValue,
    isShowClear = true,
  } = props;
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => {
    if (setValue && name) {
      setValue(name, "");
    }
    props.onChange?.({
      target: { value: "" },
    } as ChangeEvent<HTMLInputElement>);
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  return (
    <div>
      <div className={cn("input-gradient relative rounded-[14px]", className)}>
        <Input
          {...props}
          ref={ref}
          type={type === "password" && showPassword ? "text" : type}
          className={cn(
            "border-darkLavenderGrey placeholder:text-outerSpace h-full w-full border-[1.5px] py-[10px] pl-4 pr-10 text-base font-medium text-white inherit-rounded placeholder:font-medium focus:border-blueViolet focus:outline-none",
            error && "border-crimsonRed focus:border-crimsonRed",
          )}
          value={value}
        />
        {value && icon && type !== "password" && (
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
              <AppIcon src="/src/assets/eye-icon.svg" />
            ) : (
              <AppIcon src="/src/assets/hide-eye-icon.svg" />
            )}
          </span>
        )}
        {type === "text" && value && isShowClear && (
          <span
            className="absolute right-[10px] top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={handleClear}
          >
            <AppIcon src="/src/assets/close-icon.svg" />
          </span>
        )}
      </div>
      {error && <p className="mt-1 text-sm font-medium text-rose">{error}</p>}
    </div>
  );
});

export default BaseInput;
