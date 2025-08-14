import { cn } from "@/lib/utils";

interface ModifyButtonProps {
  className?: string;
  title?: string;
  onModify?: () => void;
}

const ModifyButton = ({
  className = "",
  title,
  onModify,
}: ModifyButtonProps) => {
  return (
    <div
      className={cn(
        "input-border flex h-[35px] w-[71px] cursor-pointer items-center justify-center rounded-lg border bg-blackViolet text-sm font-medium text-lavenderGray transition-all duration-300 hover:text-white",
        className,
      )}
      onClick={onModify}
    >
      {title}
    </div>
  );
};

export default ModifyButton;
