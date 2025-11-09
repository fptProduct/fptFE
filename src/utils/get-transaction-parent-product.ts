import { getPlanTypeFromPriceId } from "@/services/membership/stores";
import { PriceId } from "@/services/membership/types";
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
    const subscriptionType = getPlanTypeFromPriceId(
      transactionParent.subscriptionPriceId as PriceId | null,
    );
    const subscriptionGlowave = transactionParent.subscriptionGlowave;

    const subscriptionPeriod =
      transactionParent.subscriptionPaymentType === "YEARLY" ? "an" : "mois";

    if (format === "dot") {
      return `${subscriptionType} ・ ${subscriptionGlowave}`;
    }
    return `${subscriptionType} ${subscriptionGlowave} / ${subscriptionPeriod}`;
  } else {
    return `Carte PVC ${transactionParent.pvcProducts.reduce(
      (total, product) => total + product.quantity,
      0,
    )} ex`;
  }
};

export default getTransactionParentProduct;
