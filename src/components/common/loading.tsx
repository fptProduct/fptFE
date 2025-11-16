import { LoaderCircle } from "lucide-react";

import { cn } from "@/lib/utils";

const LoadingPage = () => {
  return (
    <div className="flex-1 flex-center">
      <LoaderCircle className="animate-spin text-primary" size={50} />
    </div>
  );
};

const LoadingComponent = ({
  start,
  center,
  size = 20,
}: {
  start?: boolean;
  center?: boolean;
  size?: number;
}) => {
  return (
    <div
      className={cn(
        "flex w-full py-3",
        start && "justify-start",
        center && "justify-center",
      )}
    >
      <LoaderCircle className="animate-spin" size={size} />
    </div>
  );
};

const Spinner = ({
  size = 20,
  className,
}: {
  size?: number;
  className?: string;
}) => {
  return <LoaderCircle className={cn("animate-spin", className)} size={size} />;
};

const Loading = ({
  className,
  classNameContent,
}: {
  className?: string;
  classNameContent?: string;
}) => {
  return (
    <div className={cn("flex w-full items-center justify-center", className)}>
      <span
        className={cn(
          "inline-block size-10 animate-spin rounded-full border-[5px] border-white border-b-blueViolet",
          classNameContent,
        )}
      ></span>
    </div>
  );
};

export { LoadingPage, LoadingComponent, Spinner, Loading };
