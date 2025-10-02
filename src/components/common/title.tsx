import { cn } from "@/lib/utils";

interface TitleCommonProps {
  title: string;
  width?: number;

  className?: string;
}

const TitleCommon = ({
  title,

  className,
}: TitleCommonProps) => {
  return (
    <p
      className={cn(
        "title-gradient text-center font-bold leading-[52px]",
        className,
      )}
    >
      {title}
    </p>
  );
};

export default TitleCommon;
