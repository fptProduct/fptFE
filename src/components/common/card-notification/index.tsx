import { cn } from "@/lib/utils";

import s from "./index.module.css";

function CardNotification({
  className,
  classNameContent,
  children,
  ...props
}: {
  className?: string;
  classNameContent?: string;
  shadow?: boolean;
} & React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={cn(s.Card, className)} {...props}>
      <div className={cn("w-full", s.CardContent, classNameContent)}>
        {children}
      </div>
    </div>
  );
}

export default CardNotification;
