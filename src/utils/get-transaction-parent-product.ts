import { getPlanTypeFromPriceId } from "@/services/membership/stores";
import { PriceId } from "@/services/membership/types";
import { TransactionItem } from "@/services/transaction/types";

const getTransactionParentProduct = (
  transactionParent: Pick<
    TransactionItem,
    | "type"
    | "subscriptionPriceId"
    | "subscriptionGlowave"
    | "subscriptionPaymentType"
    | "pvcProducts"
  >,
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
