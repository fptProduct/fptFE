import AppIcon from "@/components/app/app-icon";

import { CartItem } from "./cart-types";

interface OrderItemsListProps {
  items: CartItem[];
}

const OrderItemsList = ({ items }: OrderItemsListProps) => {
  const formatPrice = (value: number) => {
    return value.toFixed(2).replace(".", ",");
  };

  return (
    <div className="member-background card-border-5 rounded-[18px]">
      {items.map((item) => (
        <div key={item.id} className="p-3">
          {/* Product image */}
          <div className="flex items-center gap-[10px]">
            <div className="member-background h-[102px] w-[124px] flex-none rounded-lg">
              <div className="p-3 flex-center">
                <AppIcon
                  src="/assets/card-pvc-icon.svg"
                  width={100}
                  height={78}
                />
              </div>
            </div>
            <div className="flex flex-1 flex-col items-start justify-between gap-2 p-[10px] sm:flex-row sm:items-center sm:gap-[10px]">
              {/* Product Info */}
              <div className="flex-1">
                <h4 className="mb-1 text-base font-semibold text-white">
                  {item.productName}
                </h4>

                <div className="flex flex-col items-start gap-x-2 md:flex-row md:items-center">
                  <div className="gap-1 flex-center">
                    <AppIcon src="/assets/logo.svg" width={12} height={12} />
                    <p className="text-xs font-medium text-lavenderGray">
                      {item.glowave}
                    </p>
                  </div>
                  <div className="gap-1 flex-center">
                    <AppIcon
                      src="/assets/info-icon.svg"
                      width={12}
                      height={12}
                    />
                    {item.subtitle && (
                      <>
                        <p className="text-xs font-medium text-lavenderGray">
                          {item.name},
                        </p>
                        <p className="text-xs font-medium text-lavenderGray">
                          {item.subtitle}
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Price and Quantity */}
              <div className="text-left sm:text-right">
                <p className="mb-1 text-sm font-medium text-white">
                  {formatPrice(item.unitPrice)}€
                </p>
                <p className="text-xs font-medium text-lavenderGray">
                  Qté : {item.quantity}
                </p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OrderItemsList;
