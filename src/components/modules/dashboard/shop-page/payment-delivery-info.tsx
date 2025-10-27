import Visa from "@/assets/Visa-icon.svg";

interface PaymentDeliveryInfoProps {
  paymentMethod: string;
  deliveryAddress: {
    company: string;
    address: string;
  };
}

const PaymentDeliveryInfo = ({
  paymentMethod,
  deliveryAddress,
}: PaymentDeliveryInfoProps) => {
  return (
    <div className="background-card-2 card-border-3 rounded-[18px] p-6">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Payment Method */}
        <div>
          <h4 className="mb-2 text-base font-medium text-white">
            Méthode de paiement
          </h4>
          <div className="flex items-center gap-2">
            <img src={Visa} alt="Visa" className="w-8" />
            <span className="text-sm font-medium text-lavenderGray">
              {paymentMethod}
            </span>
          </div>
        </div>

        {/* Delivery Address */}
        <div>
          <h4 className="mb-2 text-base font-medium text-white">
            Adresse de livraison
          </h4>
          <div className="text-sm font-medium text-lavenderGray">
            <p>{deliveryAddress.company}</p>
            <p>{deliveryAddress.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentDeliveryInfo;
