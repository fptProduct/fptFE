import { TransactionStatus } from "@/services/transaction/types";

const checkDeliveryStatus = (status: TransactionStatus) => {
  switch (status) {
    case "PAYMENT_PENDING":
    case "PAYMENT_FAILED":
      return {
        color: "text-gray-500",
        text: "En attente d'expédition",
      };
    case "PAYMENT_SUCCESS":
    case "SHIPPING":
      return {
        color: "text-[#FF9D0A]",
        text: "En cours de livraison",
      };
    case "FINISHED":
      return {
        color: "text-Green",
        text: "Livraison réussie",
      };
    default:
      return {
        color: "text-[#FF9D0A]",
        text: "En cours de livraison",
      };
  }
};

export default checkDeliveryStatus;
