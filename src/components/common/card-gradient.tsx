import { cn } from "@/lib/utils";

interface CardGradientProps {
  children: React.ReactNode;
  className?: string;
  isDark?: boolean;
}
const CardGradient = ({
  children,
  className,
  isDark = false,
}: CardGradientProps) => {
  return (
    <div
      className={cn(
        "input-border rounded-xl border",
        isDark ? "bg-glassWhite" : "card-background",
        className,
      )}
    >
      {children}
    </div>
  );
};

export default CardGradient;
