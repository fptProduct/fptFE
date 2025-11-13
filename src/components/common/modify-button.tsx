import { cn } from "@/lib/utils";

interface ModifyButtonProps {
  className?: string;
  title?: string;
  onModify?: () => void;
  disabled?: boolean;
}

const ModifyButton = ({
  className = "",
  title,
  onModify,
  disabled = false,
}: ModifyButtonProps) => {
  return (
    <div
      className={cn(
        "input-border flex h-[35px] w-[71px] items-center justify-center rounded-lg border bg-blackViolet text-sm font-medium text-lavenderGray transition-all duration-300",
        disabled
          ? "cursor-not-allowed opacity-50"
          : "cursor-pointer hover:text-white",
        className,
      )}
      onClick={disabled ? undefined : onModify}
    >
      {title}
    </div>
  );
};

export default ModifyButton;
