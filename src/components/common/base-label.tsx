import { cn } from "@/lib/utils";
interface BaseLabelProps {
  title: string;
  className?: string;
}
const BaseLabel = ({ title, className = "" }: BaseLabelProps) => {
  return (
    <label className={cn("text-sm font-medium text-lavenderGray", className)}>
      {title}
    </label>
  );
};

export default BaseLabel;
