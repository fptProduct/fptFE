import { useState } from "react";

import { cn } from "@/lib/utils";

import AppIcon from "../app/app-icon";
import { Input } from "../ui/input";

interface BaseInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  icon?: string | React.ReactNode;
  className?: string;
  setValue?: (name: string, value: string) => void;
  error?: string;
}

const BaseInput = ({
  icon,
  className = "",
  setValue,
  error,
  ...props
}: BaseInputProps) => {
  const { type, name, value } = props;
  const [showPassword, setShowPassword] = useState(false);

  const handleClear = () => {
    if (setValue && name) {
      setValue(name, "");
    }
  };

  const toggleShowPassword = () => setShowPassword((prev) => !prev);

  return (
    <div>
      <div
        className={cn(
          className,
          "relative rounded-[14px] bg-gradient-to-t from-[#FFFFFF0A] to-[#FFFFFF00]",
        )}
      >
        <Input
          {...props}
          type={type === "password" && showPassword ? "text" : type}
          className={cn(
            "h-[42px] w-full border-[1.5px] border-whisperWhite py-[10px] pl-4 pr-10 text-base font-medium text-white inherit-rounded placeholder:font-medium placeholder:text-[#FFFFFF4D] focus:border-blueViolet focus:outline-none",
            error && "border-crimsonRed focus:border-crimsonRed",
          )}
          value={value}
        />
        {!value && icon && type !== "password" && (
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-lg">
            {icon}
          </div>
        )}
        {type === "password" && (
          <span
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={toggleShowPassword}
          >
            {showPassword ? (
              <AppIcon src="/src/assets/eye-icon.svg" />
            ) : (
              <AppIcon src="/src/assets/hide-eye-icon.svg" />
            )}
          </span>
        )}
        {type === "text" && value && (
          <span
            className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
            onClick={handleClear}
          >
            <AppIcon src="/src/assets/close-icon.svg" />
          </span>
        )}
      </div>
      {error && <p className="mt-1 text-sm font-medium text-rose">{error}</p>}
    </div>
  );
};

export default BaseInput;
