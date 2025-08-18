import { useMemo } from "react";

import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className,
}) => {
  const getVisiblePages = () => {
    const pages: (number | string)[] = [];
    const delta = 1;

    if (totalPages <= 7) {
      // Show all pages if total is 7 or less
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      // Always show first page
      pages.push(1);

      if (currentPage > delta + 2) {
        pages.push("...");
      }

      // Show pages around current page
      const start = Math.max(2, currentPage - delta);
      const end = Math.min(totalPages - 1, currentPage + delta);

      for (let i = start; i <= end; i++) {
        if (i !== 1 && i !== totalPages) {
          pages.push(i);
        }
      }

      if (currentPage < totalPages - delta - 1) {
        pages.push("...");
      }

      // Always show last page
      if (totalPages > 1) {
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  const handlePageClick = (page: number) => {
    if (page !== currentPage) {
      onPageChange(page);
    }
  };

  const visiblePages = useMemo(
    () => getVisiblePages(),
    [currentPage, totalPages],
  );

  return (
    <div
      className={cn(
        "mx-auto flex w-fit items-center justify-center gap-2",
        className,
      )}
    >
      {/* Previous button */}
      <button
        onClick={handlePrevious}
        disabled={currentPage === 1}
        className={cn(
          "flex size-8 items-center justify-center",
          currentPage === 1 && "cursor-not-allowed opacity-50",
        )}
      >
        <AppIcon
          src="/assets/return-icon.svg#id"
          width={12}
          height={12}
          className="text-white"
        />
      </button>

      {/* Page numbers */}
      <div className="flex items-center justify-center gap-2">
        {visiblePages.map((page, index) => {
          if (page === "...") {
            return (
              <div
                key={`ellipsis-${index}`}
                className="flex size-9 cursor-default items-center justify-center"
              >
                <span className="mb-2 text-sm font-bold">...</span>
              </div>
            );
          }

          const pageNumber = page as number;
          const isCurrentPage = pageNumber === currentPage;

          return (
            <button
              key={pageNumber}
              onClick={() => handlePageClick(pageNumber)}
              className={cn(
                "flex size-9 items-center justify-center rounded-[11px] bg-transparent text-sm font-medium transition-all duration-100 ease-in-out",
                isCurrentPage &&
                  "pagination-shadow scale-105 bg-blueViolet text-white",
              )}
            >
              {pageNumber}
            </button>
          );
        })}
      </div>

      {/* Next button */}
      <button
        onClick={handleNext}
        disabled={currentPage === totalPages}
        className={cn(
          "flex size-8 items-center justify-center",
          currentPage === totalPages && "cursor-not-allowed opacity-50",
        )}
      >
        <AppIcon
          src="/assets/return-icon.svg#id"
          width={12}
          height={12}
          className="rotate-180 text-white"
        />
      </button>
    </div>
  );
};

export default Pagination;
