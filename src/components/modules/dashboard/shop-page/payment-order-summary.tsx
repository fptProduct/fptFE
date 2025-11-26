import { formatEuroIntl } from "@/utils/format-currency";

interface OrderSummaryProps {
  originalAmount: number;
  amount: number;
}

const OrderSummary = ({ originalAmount, amount }: OrderSummaryProps) => {
  return (
    <div className="background-card-2 card-border-3 rounded-[18px] p-6">
      {/* Cost of items */}
      <div className="flex justify-between text-sm">
        <span className="text-sm font-medium text-lavenderGray">
          Coût des articles
        </span>
        <span className="text-base font-medium text-white">
          {formatEuroIntl(originalAmount)}€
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
            {formatEuroIntl(amount)}€
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
