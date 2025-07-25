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
    <div className="font-bold">
      <p
        className={cn(
          "title-gradient text-center font-bold leading-[52px]",
          className,
        )}
      >
        {title}
      </p>
    </div>
  );
};

export default TitleCommon;
