import CommonButton from "@/components/common/button";

interface OrderDetailsProps {
  orderId: string;
  orderDate: string;
  deliveryTime: string;
  onTrackOrder: () => void;
  onViewInvoice: () => void;
}

const OrderDetails = ({
  orderId,
  orderDate,
  deliveryTime,
  onTrackOrder,
  onViewInvoice,
}: OrderDetailsProps) => {
  return (
    <div className="card-border-2 card-border-5 rounded-[18px] p-6">
      <div className="flex flex-col items-start justify-between gap-[10px] sm:flex-row sm:items-center">
        {/* Order Info */}
        <div className="flex-1">
          <p className="text-xl font-semibold text-white">
            ID de commande : {orderId}
          </p>
          <div className="gap-o flex flex-col text-xs font-medium text-lavenderGray sm:flex-row sm:gap-[10px]">
            <p>Date de commande : {orderDate}</p>
            <p>Délais de livraison : {deliveryTime}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="w-full sm:w-auto">
          <div className="flex flex-col gap-[10px] md:flex-row">
            <CommonButton
              variant="quaternary"
              onClick={onTrackOrder}
              className="text-quaternary"
            >
              Suivre la commande
            </CommonButton>
            <CommonButton
              variant="quaternary"
              onClick={onViewInvoice}
              className="text-quaternary"
            >
              Facture
            </CommonButton>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
