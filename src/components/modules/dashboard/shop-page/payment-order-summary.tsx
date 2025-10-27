import { CartItem } from "./cart-types";

interface OrderSummaryProps {
  items: CartItem[];
  couponDiscount?: number;
}

const OrderSummary = ({ items, couponDiscount = 99.75 }: OrderSummaryProps) => {
  const formatPrice = (value: number) => {
    return value.toFixed(2).replace(".", ",");
  };

  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const total = subtotal - couponDiscount;

  return (
    <div className="background-card-2 card-border-3 rounded-[18px] p-6">
      {/* Cost of items */}
      <div className="flex justify-between text-sm">
        <span className="text-sm font-medium text-lavenderGray">
          Coût des articles
        </span>
        <span className="text-base font-medium text-white">
          {formatPrice(subtotal)}€
        </span>
      </div>

      {/* Coupon discount */}
      <div className="mt-[10px] flex justify-between text-sm">
        <span className="text-sm font-medium text-lavenderGray">Coupon</span>
        <span className="text-base font-medium text-emerald">
          -{formatPrice(couponDiscount)}€
        </span>
      </div>

      {/* Delivery fees */}
      <div className="mt-[10px] flex justify-between text-sm">
        <span className="text-sm font-medium text-lavenderGray">
          Frais de livraison
        </span>
        <span className="text-base font-medium text-white">
          Livraison gratuite
        </span>
      </div>

      {/* Divider */}
      <div className="custom-border-2 mt-[10px] pt-[10px]">
        <div className="flex justify-between text-lg font-semibold">
          <span className="text-white">Total</span>
          <span className="text-base font-medium text-white">
            {formatPrice(total)}€
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
