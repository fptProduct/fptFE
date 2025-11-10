import { TransactionItem } from "@/services/transaction/types";

export default function getTransactionCommission(
  userType: "C" | "R",
  transactionParent: TransactionItem,
) {
  if (transactionParent.type === "PVC_CARD") {
    return (
      transactionParent.pvcProducts.reduce(
        (total, product) => total + product.quantity,
        0,
      ) * 10
    );
  }

  if (transactionParent.type === "SUBSCRIPTION") {
    if (userType === "R") {
      return transactionParent.amount;
    }
    if (userType === "C") {
      if (transactionParent.subscriptionPaymentType === "MONTHLY") {
        return transactionParent.amount * 0.5;
      }
      return transactionParent.amount * 0.2;
    }
  }
}
