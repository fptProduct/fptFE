import { cn } from "@/lib/utils";

interface ButtonActionProps {
  icon: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const ButtonAction = ({ icon, className = "", onClick }: ButtonActionProps) => {
  return (
    <div
      className={cn(
        "input-gradient cusor-pointer input-border flex size-[42px] items-center justify-center rounded-xl border",
        className,
      )}
      onClick={onClick}
    >
      {icon}
    </div>
  );
};

export default ButtonAction;
