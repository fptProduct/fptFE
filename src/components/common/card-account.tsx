import { cn } from "@/lib/utils";

interface CardAccountProps {
  className?: string;
  children?: React.ReactNode;
}
const CardAccount = ({ className = "", children }: CardAccountProps) => {
  return (
    <div
      className={cn(
        "input-border flex rounded-[18px] border bg-glassWhite px-4 py-3",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default CardAccount;
