import { getPlanTypeFromPriceId } from "@/services/membership/stores";
import { PriceId } from "@/services/membership/types";
import { SaleCommissionItem } from "@/services/sales/types";

const getTransactionParentProduct = (transaction: SaleCommissionItem) => {
  if (transaction.commissionType === "SUBSCRIPTION") {
    return `${getPlanTypeFromPriceId(transaction.transactionParent.subscriptionPriceId as PriceId | null)} ・ ${transaction.transactionParent.subscriptionGlowave}`;
  } else {
    return transaction.transactionParent.pvcProducts.reduce(
      (total, product) => total + product.quantity,
      0,
    );
  }
};

export default getTransactionParentProduct;
