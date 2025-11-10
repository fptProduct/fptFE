import { TransactionStatus } from "@/services/transaction/types";

const checkTransactionStatus = (status: TransactionStatus) => {
  switch (status) {
    case "PAYMENT_SUCCESS":
    case "FINISHED":
    case "SHIPPING":
      return {
        color: "text-Green",
        text: "Payée",
      };
    case "PAYMENT_PENDING":
      return {
        color: "text-[#FF9D0A]",
        text: "En attente de paiement",
      };
    case "PAYMENT_FAILED":
      return {
        color: "text-red-500",
        text: "Paiement échoué",
      };
    default:
      return {
        color: "text-[#FF9D0A]",
        text: "Paiement échoué",
      };
  }
};

export default checkTransactionStatus;
