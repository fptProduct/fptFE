import { Textarea } from "@/components/ui/textarea";

import { cn } from "@/lib/utils";

interface BaseTextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  className?: string;
  error?: string;
}

const BaseTextarea = ({
  className = "",
  error,
  ...props
}: BaseTextareaProps) => {
  const { value } = props;

  return (
    <>
      <div className={cn("input-gradient relative rounded-[14px]", className)}>
        <Textarea
          {...props}
          className={cn(
            "h-full w-full resize-none border-[1.5px] border-darkLavenderGrey px-4 py-[10px] text-base font-medium text-white inherit-rounded placeholder:font-medium placeholder:text-[#FFFFFF4D] focus:border-blueViolet focus:outline-none",
            error && "border-crimsonRed focus:border-crimsonRed",
          )}
          value={value}
        />
      </div>
      {error && <p className="mt-1 text-sm font-medium text-rose">{error}</p>}
    </>
  );
};

export default BaseTextarea;
