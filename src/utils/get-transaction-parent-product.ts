import { TransactionItem } from "@/services/transaction/types";

const getTransactionParentProduct = (
  transactionParent: TransactionItem,
  format: "dot" | "slash" = "dot",
  commissionType?: string,
) => {
  if (
    commissionType === "SUBSCRIPTION" ||
    transactionParent.type === "SUBSCRIPTION"
  ) {
    const subscriptionType =
      transactionParent.subscriptionTier.charAt(0).toUpperCase() +
      transactionParent.subscriptionTier.slice(1).toLowerCase();

    const subscriptionGlowave = transactionParent.subscriptionGlowave;
    const subscriptionPeriod = transactionParent.subscriptionTrial
      ? "15 jours"
      : transactionParent.subscriptionPaymentType === "YEARLY"
        ? "an"
        : "mois";

    // dot
    if (format === "dot") {
      return `${subscriptionType} ・ ${subscriptionGlowave} GloWave / ${subscriptionPeriod}`;
    }
    // slash
    return `${subscriptionType} ${subscriptionGlowave} GloWave / ${subscriptionPeriod}`;
  } else {
    return `Carte PVC ${transactionParent.pvcProducts.reduce(
      (total, product) => total + product.quantity,
      0,
    )} ex`;
  }
};

export default getTransactionParentProduct;
