import { cn } from "@/lib/utils";

interface ButtonActionProps {
  icon: React.ReactNode;
  className?: string;
}

const ButtonAction = ({ icon, className = "" }: ButtonActionProps) => {
  return (
    <div
      className={cn(
        "input-gradient cusor-pointer input-border flex size-[42px] items-center justify-center rounded-xl border",
        className,
      )}
    >
      {icon}
    </div>
  );
};

export default ButtonAction;
