import { cn } from "@/lib/utils";

interface ButtonActionProps {
  icon: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}

const ButtonAction = ({
  icon,
  className = "",
  onClick,
  disabled,
}: ButtonActionProps) => {
  return (
    <div
      className={cn(
        "input-gradient input-border flex size-[42px] cursor-pointer items-center justify-center rounded-xl border",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
      onClick={disabled ? undefined : onClick}
    >
      {icon}
    </div>
  );
};

export default ButtonAction;
