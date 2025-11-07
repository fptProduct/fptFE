import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { cn } from "@/lib/utils";
import { ReferralCommissionItem } from "@/services/user/types";
import getTransactionParentProduct from "@/utils/transaction-parent-product";

export type ClientPaymentItemType = "inprogress" | "history";

interface ClientPaymentItemProps {
  referralCommission: ReferralCommissionItem;
  type: ClientPaymentItemType;
}

const ClientPaymentItem = ({
  referralCommission,
  type,
}: ClientPaymentItemProps) => {
  const name =
    referralCommission.transactionParent.user.firstName +
    " " +
    referralCommission.transactionParent.user.lastName;

  const initials = name
    ? name
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase())
        .join("")
        .slice(0, 2)
    : "?";

  return (
    <div className="card-border-2 flex flex-col items-start justify-between gap-3 rounded-[18px] px-4 py-3 text-white md:flex-row md:items-center md:gap-0">
      {/* Left: Avatar + Info */}
      <div className="flex w-full flex-1 items-center justify-between md:w-auto md:flex-none">
        <div className="flex items-center gap-3">
          <Avatar className="size-6 md:size-9">
            <AvatarFallback className="bg-electricPurple text-xs font-medium text-black md:text-lg">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div>
            <p className="text-sm font-medium">{name}</p>
            <p className="text-xs font-medium text-lavenderGray">
              {referralCommission.createdAt}
            </p>
            <div
              className="hidden cursor-pointer items-center gap-1 text-xs text-lavenderGray md:flex"
              onClick={() =>
                navigator.clipboard.writeText(
                  referralCommission.transactionParent.user.userId,
                )
              }
            >
              <span>{referralCommission.transactionParent.user.userId}</span>
              <img src="/assets/save-icon.svg" alt="copy" className="size-3" />
            </div>
          </div>
        </div>

        <div
          className="flex cursor-pointer items-center gap-1 text-xs text-lavenderGray md:hidden"
          onClick={() =>
            navigator.clipboard.writeText(
              referralCommission.transactionParent.user.userId,
            )
          }
        >
          <span>{referralCommission.transactionParent.user.userId}</span>
          <img src="/assets/save-icon.svg" alt="copy" className="size-3" />
        </div>
      </div>
      {/* Mid: Payment Package*/}
      <div className="flex w-full flex-1 justify-between md:w-0">
        <div className="flex flex-1 items-center justify-start md:justify-center">
          <div className="card-border-2 card-border-5 flex w-[240px] items-center justify-center rounded-xl py-2 text-sm font-medium text-translucentWhite md:w-[160px]">
            <p>{getTransactionParentProduct(referralCommission)}</p>
          </div>
        </div>
        {/* Right: Price */}

        <div
          className={cn(
            "min-w-[75px] rounded-full px-2 py-1 text-sm font-medium flex-center",
            type === "inprogress"
              ? "border border-orangeYellow text-orangeYellow"
              : "border border-Green text-Green",
          )}
        >
          {referralCommission.amount}€
        </div>
      </div>
    </div>
  );
};

export default ClientPaymentItem;
