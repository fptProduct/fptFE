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
    <button
      className={cn(
        "input-gradient input-border flex size-[42px] items-center justify-center rounded-xl border",
        disabled && "cursor-not-allowed opacity-50",
        className,
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
    </button>
  );
};

export default ButtonAction;
