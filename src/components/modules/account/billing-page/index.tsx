import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";

import { useMembershipStore } from "@/services/membership/stores";
import { UserActions } from "@/services/user/actions";
import { useUserStores } from "@/services/user/stores";
import { formatEuroIntl } from "@/utils/format-currency";
import { toDayMonthYear } from "@/utils/format-date-time";
import { formatPackageName } from "@/utils/format-package-name";

import ButtonActive from "./button-active";
import ModifyBilling from "./modify-billing";
import Subscription from "./subscription";

export type TabBillingType = "billing" | "subscription";

const tabs = [
  { id: "billing" as TabBillingType, label: "Facturation" },
  { id: "subscription" as TabBillingType, label: "Abonnement" },
];
const BillingPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = ((searchParams.get("tab") as TabBillingType) ||
    "billing") as TabBillingType;

  // Use membership store
  const {
    amount,
    isTrial,
    nextBilling,
    expiredAt,
    isCancelSubscription,
    totalGlowave,
    tier,
    getPackageName,
    getPaymentPeriod,
    fetchMembership,
  } = useMembershipStore();

  // User store
  const { user } = useUserStores();
  const isSubscriptionDisabled = Boolean(
    user?.isInMembershipTeam && !user?.isMembership,
  );

  const isDisabled = user?.role !== "OWNER";

  // Fetch membership data on component mount
  useEffect(() => {
    fetchMembership();
  }, [fetchMembership]);

  useEffect(() => {
    const fetchGetMe = async () => {
      const res = await UserActions.GetMe();
      UserActions.setState({ user: res.payload });
    };

    fetchGetMe();
  }, []);

  const handleChangeTab = (tab: TabBillingType) => {
    setSearchParams({ tab });
  };

  const getNextBillingAmountLabel = () => {
    if (!nextBilling?.amount) return "0€";
    const { amount, discountAmount, tier } = nextBilling;
    const display =
      tier === "PREMIUM" && (discountAmount ?? 0) > 0
        ? Math.max(0, amount - (discountAmount ?? 0))
        : amount;
    return `${formatEuroIntl(display)}€`;
  };

  return (
    <div className="mt-8">
      <div className="mx-auto max-w-[560px]">
        <h4 className="text-xl font-semibold">Facturation</h4>
        <p className="text-sm font-medium text-lavenderGray">
          Gérez votre facturation
        </p>
        <div className="input-border bill-card-gradient bg-sideBar mt-[31px] rounded-xl border-[2px] px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1">
                <div className="size-[6px] rounded-full bg-emerald"></div>
                <div className="flex items-center gap-1 text-sm font-medium">
                  {isTrial ? (
                    "Période d’éssai Business"
                  ) : (
                    // <p className="text-sm font-medium text-LavenderMist">
                    //   {getPackageName()} · {totalGlowave} GloWave{" "}
                    //   {totalGlowave > 1 ? "Profiles" : "Profile"}
                    // </p>
                    <p className="text-sm font-medium text-LavenderMist">
                      {tier === "PREMIUM" && (totalGlowave ?? 0) - 3 > 0
                        ? `${formatPackageName(tier)} + ${(totalGlowave ?? 0) - 3} GloWave`
                        : getPackageName()}
                    </p>
                  )}
                </div>
              </div>

              {amount ? (
                <p className="ml-[10px] text-xs font-medium text-lavenderGray">
                  {`${formatEuroIntl(amount)}€ par ${getPaymentPeriod()}`}
                </p>
              ) : null}
            </div>

            {expiredAt && (
              <div className="text-right text-xs font-medium">
                <p className="text-lavenderGray">
                  Prochaine facture :{" "}
                  {nextBilling?.date
                    ? toDayMonthYear(nextBilling.date)
                    : expiredAt
                      ? toDayMonthYear(expiredAt)
                      : "-"}
                </p>
                <p>
                  {isCancelSubscription
                    ? "Free : 0€"
                    : nextBilling?.tier === "PREMIUM" &&
                        (nextBilling?.extraGlowaves ?? 1) > 0
                      ? `${formatPackageName(nextBilling?.tier)} + ${
                          nextBilling?.extraGlowaves
                        } GloWave : ${getNextBillingAmountLabel()}`
                      : `${formatPackageName(nextBilling?.tier)} : ${getNextBillingAmountLabel()}`}
                </p>
                {/* <p>
                  {isCancelSubscription
                    ? "Free : 0€"
                    : `${formatPackageName(nextBilling?.tier)} · ${
                        nextBilling?.totalGlowaves ?? 1
                      } GloWave ${(nextBilling?.totalGlowaves ?? 1) > 1 ? "Profiles" : "Profile"} : ${
                        nextBilling?.amount
                          ? `${formatEuroIntl(nextBilling.amount)}€`
                          : "0€"
                      }`}
                </p> */}
              </div>
            )}
          </div>
        </div>

        <div className="mt-[30px] flex gap-[6px]">
          {tabs.map((tab) => {
            const isTabDisabled =
              tab.id === "subscription" &&
              (isSubscriptionDisabled || isDisabled || user.userType === "R");
            return (
              <ButtonActive
                key={tab.id}
                title={tab.label}
                isActive={activeTab === tab.id}
                className={
                  isTabDisabled ? "cursor-not-allowed opacity-50" : undefined
                }
                onChangeTab={() => {
                  if (isTabDisabled) return;
                  handleChangeTab(tab.id);
                }}
              />
            );
          })}
        </div>
      </div>
      <div className="mx-auto mt-[30px] max-w-[1100px] p-0 md:px-6">
        {activeTab === "billing" ? <ModifyBilling /> : <Subscription />}
      </div>
    </div>
  );
};

export default BillingPage;
