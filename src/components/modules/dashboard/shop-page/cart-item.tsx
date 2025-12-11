import AppIcon from "@/components/app/app-icon";

import { cn } from "@/lib/utils";

import { CartItem as CartItemType } from "./cart-types";

interface CartItemProps {
  item: CartItemType;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
  isLast?: boolean;
  className?: string;
  classNameInfo?: string;
  classFlex?: string;
  classWidth?: string;
  classGap?: string;
}

const CartItem = ({
  item,
  onUpdateQuantity,
  onRemove,
  isLast,
  className,
  classNameInfo,
  classFlex,
  classWidth,
  classGap,
}: CartItemProps) => {
  const formatPrice = (value: number) => {
    return value.toFixed(2).replace(".", ",");
  };

  return (
    <div className={cn("p-3", !isLast && "custom-border", className)}>
      <div className={cn("flex gap-4", classFlex)}>
        {/* Product image */}
        <div
          className={cn(
            "member-background h-[102px] w-[124px] rounded-lg",
            classWidth,
          )}
        >
          <div className="p-3 flex-center">
            <AppIcon src="/assets/card-pvc-icon.svg" width={100} height={78} />
          </div>
        </div>

        {/* Product details */}
        <div className={cn("flex w-full flex-col gap-[23px]", classGap)}>
          <div>
            <div className="mb-1 flex items-center justify-between">
              <h3 className="text-base font-semibold text-white">
                {item.productName}
              </h3>
              {/* Remove button */}
              <button
                onClick={() => onRemove(item.id)}
                className="text-lavenderGray"
              >
                <AppIcon src="/assets/Close.svg" width={14} height={14} />
              </button>
            </div>
            <div
              className={cn(
                "flex flex-1 flex-col items-start gap-x-2",
                classNameInfo,
              )}
            >
              <div className="gap-1 flex-center">
                <div className="h-3 w-3">
                  <AppIcon src="/assets/logo.svg" width={12} height={12} />
                </div>
                <p className="line-clamp-1 break-all text-xs font-medium text-lavenderGray">
                  {item.glowave}
                </p>
              </div>
              <div className="gap-1 flex-center">
                <div className="h-3 w-3">
                  <AppIcon src="/assets/info-icon.svg" width={14} height={12} />
                </div>
                <p className="line-clamp-1 break-all text-xs font-medium leading-3 text-lavenderGray">
                  {item.name}
                  {item.subtitle && `, ${item.subtitle}`}
                </p>
              </div>
            </div>
          </div>

          {/* Quantity controls */}
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-white">
              {formatPrice(item.unitPrice)}€
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))
                }
                className="member-background flex items-center justify-center rounded-[5px] p-[3px] text-xl text-lavenderGray"
              >
                <AppIcon src="/assets/minus-icon.svg" width={12} height={12} />
              </button>
              <span className="text-center text-white">{item.quantity}</span>
              <button
                onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                className="member-background flex items-center justify-center rounded-[5px] p-[3px] text-xl text-lavenderGray"
              >
                <AppIcon
                  src="/assets/plus-gray-icon.svg"
                  width={12}
                  height={12}
                  className="text-lavenderGray"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
