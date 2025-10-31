import { cn } from "@/lib/utils";

import { CartItem } from "./cart-types";

interface OrderSummaryProps {
  items: CartItem[];
  className?: string;
}

const OrderSummary = ({ items, className }: OrderSummaryProps) => {
  const formatPrice = (value: number) => {
    return value.toFixed(2).replace(".", ",");
  };

  const totalArticles = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);

  return (
    <>
      <div className="mb-6">
        <h3 className={cn("mb-3 text-base font-medium text-white", className)}>
          Total panier
        </h3>
        <div className="background-card-2 card-border-3 rounded-[18px] p-3">
          {/* Order Summary */}
          <div className="">
            <p className="text-sm font-medium text-white">
              {totalArticles} articles
            </p>

            {/* Item breakdown */}
            <div className="mt-[10px] space-y-2">
              {items.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-sm font-medium text-lavenderGray">
                    {item.quantity} x {item.productName} - {item.glowave}
                  </span>
                  <span className="text-white">
                    {formatPrice(item.totalPrice)}€
                  </span>
                </div>
              ))}
            </div>

            {/* Coupon */}
            {/* <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-sm font-medium text-lavenderGray">
                Coupon
              </span>
              <span className="text-base font-medium text-emerald">
                -99,75€€
              </span>
            </div> */}

            {/* Shipping */}
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="flex-1 text-sm font-medium text-lavenderGray">
                Frais de livraison
              </span>
              <span className="text-base font-medium text-white">
                Livraison gratuite
              </span>
            </div>

            {/* Total */}
            <div className="custom-border-2 mt-[10px] pt-[10px]">
              <div className="flex justify-between text-lg font-semibold">
                <span className="text-white">Total</span>
                <span className="text-base font-medium text-white">
                  {formatPrice(subtotal)}€
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OrderSummary;
