import { TransactionItem } from "@/services/transaction/types";
import { formatPackageName } from "@/utils/format-package-name";

const getTransactionParentProduct = (
  transactionParent: TransactionItem,
  format: "dot" | "slash" = "dot",
  commissionType?: string,
) => {
  if (
    commissionType === "SUBSCRIPTION" ||
    transactionParent.type === "SUBSCRIPTION"
  ) {
    const subscriptionType = formatPackageName(
      transactionParent.subscriptionTier,
    );

    const subscriptionGlowave =
      transactionParent.subscriptionGlowave ?? 1;
    const subscriptionPeriod = transactionParent.subscriptionTrial
      ? "7 jours"
      : transactionParent.subscriptionPaymentType === "YEARLY"
        ? "an"
        : "mois";

    // dot
    if (format === "dot") {
      return `${subscriptionType} ・ ${subscriptionGlowave} GloWave Profile / ${subscriptionPeriod}`;
    }
    // slash
    return `${subscriptionType} ${subscriptionGlowave} GloWave Profile / ${subscriptionPeriod}`;
  } else {
    return `Carte PVC ${transactionParent.pvcProducts.reduce(
      (total, product) => total + product.quantity,
      0,
    )} ex`;
  }
};

export default getTransactionParentProduct;
