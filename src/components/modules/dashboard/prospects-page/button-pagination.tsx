import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";
interface ButtonPaginationProps {
  currentPage?: number;
  totalPage?: number;
  className?: string;
  onClick?: () => void;
}
const ButtonPagination = ({
  currentPage,
  totalPage,
  className = "",
  onClick,
}: ButtonPaginationProps) => {
  return (
    <div
      className={cn(
        "pagination-gradient h-[27px] w-max cursor-pointer rounded-xl p-[2px]",
        className,
      )}
      onClick={onClick}
    >
      <div className="pagination-shadow pagination-background flex h-full w-full items-center justify-center gap-1 rounded-[10px] px-[6px]">
        <div className="flex gap-[2px] text-sm font-medium">
          <span>{currentPage}</span>
          <p>sur</p>
          <span>{totalPage}</span>
        </div>
        <AppIcon src="/assets/select-icon.svg#id" width={6} height={8} />
      </div>
    </div>
  );
};

export default ButtonPagination;
