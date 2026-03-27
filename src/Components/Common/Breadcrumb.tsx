import { memo } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../lib/utils";


type BreadcrumbItem = {
  name: string;
  link?: string;
};

interface BreadcrumbProps {
  data: BreadcrumbItem[];
  className?: string;
  /** Override màu / font cho link (vd. trang chi tiết phong cách cổ) */
  linkClassName?: string;
  /** Override màu / font cho mục hiện tại (không có link) */
  currentClassName?: string;
  /** Class thêm cho icon phân cách */
  separatorClassName?: string;
}

function Breadcrumb({
  data,
  className = "",
  linkClassName,
  currentClassName,
  separatorClassName,
}: BreadcrumbProps) {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol
        className={cn(
          "flex flex-wrap list-none p-0 m-0 border-b-0 items-center",
          className
        )}
      >
        {data.map((dataItem, index) => (
          <li
            key={`${index}-${dataItem.name}`}
            className="inline-flex items-center"
          >
            {dataItem.link ? (
              <Link
                to={dataItem.link}
                className={cn(
                  "text-[##c89b3c] font-manrope text-label-large-medium font-semibold",
                  linkClassName
                )}
              >
                {dataItem.name}
              </Link>
            ) : (
              <span
                className={cn(
                  "text-accent font-manrope text-label-large-medium leading-[150%]",
                  currentClassName
                )}
              >
                {dataItem.name}
              </span>
            )}

            {index < data.length - 1 && (
              <img
                src="/src/assets/care-right-icon.svg"
                alt=""
                width={16}
                height={16}
                className={cn("mx-2 flex-shrink-0", separatorClassName)}
              />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default memo(Breadcrumb);