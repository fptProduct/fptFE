import Packages from "@/components/app/popup-subcription/components/packages";
import TableBenefitPackages from "@/components/app/popup-subcription/components/table-benefit-packages";
import TitleCommon from "@/components/common/title";
import ButtonNavigate from "@/components/modules/dashboard/_components/button-navigate";

import { cn } from "@/lib/utils";
import { getPlanConfig } from "@/services/membership/plan-config";
import { useMembershipStore } from "@/services/membership/stores";
import { PriceId } from "@/services/membership/types";
import { useUserStores } from "@/services/user/stores";
import { formatPackageName } from "@/utils/format-package-name";

import AppIcon from "../../app-icon";

import {
  FEATURES_BASIC,
  FEATURES_FREE,
  getFeaturesPremium,
} from "./package-data";

export type TabType = "Monthly" | "Annually";
export type PlanType = "Free" | "Basic" | "Premium";

const tabs = [
  { id: "Monthly" as TabType, label: "Mensuel" },
  { id: "Annually" as TabType, label: "Annuel" },
];

interface SubscriptionPricingCopyProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
  onSelectPlan: (plan: PlanType) => void;
}

const SubscriptionPricing = ({
  activeTab,
  onChangeTab,
  onSelectPlan,
}: SubscriptionPricingCopyProps) => {
  const { user } = useUserStores();
  const { stripePriceId, tier, pricing } = useMembershipStore();

  type Plan = {
    plan: PlanType;
    period: "monthly" | "yearly";
  };

  const getPlanTypeFromPriceId = (stripePriceId: PriceId | null): Plan => {
    const id = (stripePriceId ?? "").trim() as PriceId | "";
    if (!id)
      return {
        plan: "Free",
        period: "monthly",
      };

    if (stripePriceId === import.meta.env.VITE_BASIC_MONTHLY)
      return {
        plan: "Basic",
        period: "monthly",
      };

    if (stripePriceId === import.meta.env.VITE_BASIC_YEARLY)
      return {
        plan: "Basic",
        period: "yearly",
      };

    if (stripePriceId === import.meta.env.VITE_PREMIUM_MONTHLY)
      return {
        plan: "Premium",
        period: "monthly",
      };

    if (stripePriceId === import.meta.env.VITE_PREMIUM_YEARLY)
      return {
        plan: "Premium",
        period: "yearly",
      };

    // Default fallback
    return {
      plan: "Free",
      period: "monthly",
    };
  };

  const getButtonText = (
    plan: PlanType,
    type: "monthly" | "yearly",
  ): string => {
    const planType = getPlanTypeFromPriceId(stripePriceId);

    switch (plan) {
      case "Free":
        if (tier === "FREE" && window.location.pathname === "/manage-billing")
          return "Votre abonnement";
        if (!stripePriceId) return "Commencer";
        return "Passer à Free";

      case "Basic":
        if (user?.allowTrial) return "Commencer";

        if (
          planType.plan === "Basic" &&
          planType.period === type &&
          window.location.pathname === "/manage-billing"
        )
          return "Votre abonnement";

        if (
          planType.plan === "Basic" &&
          planType.period !== type &&
          window.location.pathname === "/manage-billing"
        )
          // return `Passer à ${formatPackageName("BASIC")}`;
          return "Mise à niveau";

        if (
          planType.plan !== "Basic" &&
          window.location.pathname === "/manage-billing"
        )
          return `Passer à ${formatPackageName("BASIC")}`;

        return "Commencer";

      case "Premium":
        if (user?.allowTrial) return "Essai gratuit";

        if (
          planType.plan === "Premium" &&
          planType.period === type &&
          window.location.pathname === "/manage-billing"
        )
          // return "Votre abonnement";
          return "Mise à niveau";

        if (
          planType.plan === "Premium" &&
          planType.period !== type &&
          window.location.pathname === "/manage-billing"
        )
          // return `Passer à ${formatPackageName("PREMIUM")}`;
          return "Mise à niveau";

        if (
          planType.plan !== "Premium" &&
          window.location.pathname === "/manage-billing"
        )
          return `Passer à ${formatPackageName("PREMIUM")}`;

        return "Commencer";
    }
  };

  const scrollToSection = () => {
    const element = document.getElementById("benefitPackages");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  const handleSelectPlan = (plan: PlanType) => {
    onSelectPlan(plan);
  };

  // Check if a plan is the current plan
  const isCurrentPlan = (plan: PlanType, billingType: TabType): boolean => {
    const type = billingType === "Monthly" ? "monthly" : "yearly";
    // return getButtonText(plan, type) === "Votre abonnement";
    if (window.location.pathname !== "/manage-billing") return false;

    const currentPlan = getPlanTypeFromPriceId(stripePriceId);

    if (plan === "Free") {
      return tier === "FREE";
    }

    if (user?.allowTrial) return false;

    if (plan === "Basic") {
      return currentPlan.plan === "Basic" && currentPlan.period === type;
    }

    return currentPlan.plan === "Premium" && currentPlan.period === type;
  };

  // Get badge discount text if there's a monthly discount
  const getMonthlyDiscountBadge = (): string | undefined => {
    if (!user?.stripeDiscount) {
      return undefined;
    }

    const monthlyDiscount = user.stripeDiscount.find(
      (d) => d.paymentType === "MONTHLY",
    );

    // Show badge if there's any discount for monthly
    if (monthlyDiscount?.discount && monthlyDiscount.discount > 0) {
      return `-${monthlyDiscount.discount}% parrainage`;
    }

    return undefined;
  };

  // Get badge discount text if there's a yearly discount
  const getYearlyDiscountBadge = (): string | undefined => {
    if (!user?.stripeDiscount) {
      return undefined;
    }

    const yearlyDiscount = user.stripeDiscount.find(
      (d) => d.paymentType === "YEARLY",
    );

    // Show badge if there's any discount for yearly
    if (yearlyDiscount?.discount && yearlyDiscount.discount > 0) {
      return `-${yearlyDiscount.discount}% parrainage`;
    }

    return undefined;
  };

  // Get prices from plan config
  const basicMonthlyConfig = getPlanConfig("basic", "monthly");
  const premiumMonthlyConfig = getPlanConfig("premium", "monthly");
  const basicYearlyConfig = getPlanConfig("basic", "yearly");
  const premiumYearlyConfig = getPlanConfig("premium", "yearly");

  const basicMonthlyPrice = basicMonthlyConfig?.price ?? 8;
  const premiumMonthlyPrice = premiumMonthlyConfig?.price ?? 12;
  const basicYearlyPrice = basicYearlyConfig?.price ?? 6.67;
  const premiumYearlyPrice = premiumYearlyConfig?.price ?? 10;

  return (
    <>
      {!user?.isMembership && (
        <div className="my-[30px] pt-10">
          <TitleCommon
            title="Choisir un abonnement"
            width={200}
            className="w:[200px] mx-auto text-center text-[48px] font-bold leading-[52px] sm:w-[400px]"
          />
          <p className="mt-[10px] text-center text-sm font-medium text-lavenderGray">
            Commencez l’aventure GloWave
          </p>
          <p className="text-center text-sm font-medium text-lavenderGray">
            Profitez d’une période d’essai gratuite de 7 jours.
          </p>
        </div>
      )}
      {/* <p className="pb-3 text-center text-xs font-semibold text-lavenderGray">
        Prix hors taxes
      </p> */}
      <div className="background-purple mx-auto mb-[42px] w-max gap-[2px] rounded-full border-1 border-lightPurple px-2 py-[6px] text-sm font-normal flex-center">
        <div className="text-lightPurple">
          <AppIcon src="/assets/check-percent-icon.svg#id" />
        </div>
        <span className="gradient-text text-sm font-medium">
          Offre de lancement !
        </span>
      </div>
      {/* button navigate */}
      <div
        id="packagesSection"
        className={cn(
          "mx-auto flex h-[42px] w-[295px] items-center gap-1 rounded-full border-2 border-lightGray p-1",
          !user?.isMembership ? "mb-[42px] xl:mb-[85px]" : "mb-[42px]",
        )}
      >
        {tabs.map((tab) => (
          <ButtonNavigate
            key={tab.id}
            onClick={() => onChangeTab(tab.id)}
            isActive={activeTab === tab.id}
            className="h-[34px] w-full"
          >
            {tab.label}
          </ButtonNavigate>
        ))}
      </div>

      <div className="relative">
        <div className="color-darkviolet pointer-events-none absolute -top-8 left-1/2 z-0 mx-auto h-[305px] w-full -translate-x-1/2 rounded-full blur-[150px]"></div>
        <div
          className={cn(
            "mx-auto grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3",
            stripePriceId && "mb-[100px]",
          )}
        >
          {/* Packages Free */}
          {(() => {
            const isCurrent = isCurrentPlan("Free", activeTab);
            const packageContent = (
              <Packages
                title="Free"
                price={0}
                description="pour toujours"
                buttonText={getButtonText("Free", "monthly")}
                features={FEATURES_FREE}
                className={cn(
                  "h-[670px] flex-1",
                  isCurrent && "!bg-DarkBurgundy",
                )}
                type="Free"
                onSelect={() => handleSelectPlan("Free")}
                stripeDiscount={user?.stripeDiscount}
                billingType={activeTab}
              />
            );

            if (isCurrent) {
              return (
                <div className="banner-gradient flex h-[670px] flex-1 flex-col rounded-[26px] p-[2px]">
                  {packageContent}
                </div>
              );
            }
            return packageContent;
          })()}
          {/* Packages Basic */}
          {activeTab === "Monthly"
            ? (() => {
                const isCurrent = isCurrentPlan("Basic", "Monthly");
                const packageContent = (
                  <Packages
                    title={formatPackageName("BASIC")}
                    price={basicMonthlyPrice}
                    description="/mois"
                    buttonText={getButtonText("Basic", "monthly")}
                    features={FEATURES_BASIC}
                    className={cn(
                      "h-[670px] flex-1",
                      isCurrent && "!bg-DarkBurgundy",
                    )}
                    type="Basic"
                    onSelect={() => handleSelectPlan("Basic")}
                    stripeDiscount={user?.stripeDiscount}
                    billingType={activeTab}
                    badgeDiscount={getMonthlyDiscountBadge()}
                  />
                );

                if (isCurrent) {
                  return (
                    <div className="banner-gradient flex h-[670px] flex-1 flex-col rounded-[26px] p-[2px]">
                      {packageContent}
                    </div>
                  );
                }
                return packageContent;
              })()
            : (() => {
                const isCurrent = isCurrentPlan("Basic", "Annually");
                const packageContent = (
                  <Packages
                    title={formatPackageName("BASIC")}
                    badge="2 mois offerts"
                    price={basicYearlyPrice}
                    description="/mois"
                    subDescription="Prélèvement annuel de 144€"
                    buttonText={getButtonText("Basic", "yearly")}
                    features={FEATURES_BASIC}
                    className={cn(
                      "h-[670px] flex-1",
                      isCurrent && "!bg-DarkBurgundy",
                    )}
                    type="Basic"
                    onSelect={() => handleSelectPlan("Basic")}
                    stripeDiscount={user?.stripeDiscount}
                    billingType={activeTab}
                    badgeDiscount={getYearlyDiscountBadge()}
                  />
                );

                if (isCurrent) {
                  return (
                    <div className="banner-gradient flex h-[670px] flex-1 flex-col rounded-[26px] p-[2px]">
                      {packageContent}
                    </div>
                  );
                }
                return packageContent;
              })()}
          {/* Packages Premium */}
          {(() => {
            const isCurrentMonthly =
              activeTab === "Monthly" && isCurrentPlan("Premium", "Monthly");
            const isCurrentYearly =
              activeTab === "Annually" && isCurrentPlan("Premium", "Annually");
            const isCurrent = isCurrentMonthly || isCurrentYearly;

            // No membership: always apply banner-gradient and !bg-DarkBurgundy
            // Has membership: apply banner-gradient and !bg-DarkBurgundy only for the current plan
            const shouldShowBanner =
              !user?.isMembership || (user?.isMembership && isCurrent);
            const shouldShowDarkBg =
              !user?.isMembership || (user?.isMembership && isCurrent);

            const packageContent = (
              <>
                {!user?.isMembership && (
                  <span className="mx-auto block pb-[10px] pt-3 text-base font-medium text-white">
                    Essayez-le sans carte de crédit !
                  </span>
                )}
                {activeTab === "Monthly" ? (
                  <Packages
                    title={formatPackageName("PREMIUM")}
                    price={premiumMonthlyPrice}
                    description="/mois"
                    buttonText={getButtonText("Premium", "monthly")}
                    features={getFeaturesPremium("Monthly")}
                    className={cn(
                      "flex-1",
                      shouldShowDarkBg && "!bg-DarkBurgundy",
                    )}
                    type="Premium"
                    onSelect={() => handleSelectPlan("Premium")}
                    stripeDiscount={user?.stripeDiscount}
                    billingType={activeTab}
                    badgeDiscount={getMonthlyDiscountBadge()}
                  />
                ) : (
                  <Packages
                    title={formatPackageName("PREMIUM")}
                    badge="2 mois offerts"
                    price={premiumYearlyPrice}
                    description="/mois"
                    subDescription="Prélèvement annuel de 348€"
                    buttonText={getButtonText("Premium", "yearly")}
                    features={getFeaturesPremium("Annually")}
                    className={cn(
                      "flex-1",
                      shouldShowDarkBg && "!bg-DarkBurgundy",
                    )}
                    type="Premium"
                    onSelect={() => handleSelectPlan("Premium")}
                    stripeDiscount={user?.stripeDiscount}
                    billingType={activeTab}
                    badgeDiscount={getYearlyDiscountBadge()}
                  />
                )}
              </>
            );

            if (shouldShowBanner) {
              return (
                <div
                  className={cn(
                    "banner-gradient flex h-[670px] flex-1 flex-col rounded-[26px] p-[2px]",
                    {
                      "mt-12 h-[720px] -translate-y-12 xl:mt-0":
                        !user?.isMembership,
                    },
                  )}
                >
                  {packageContent}
                </div>
              );
            }

            return (
              <div
                className={cn("flex h-[670px] flex-1 flex-col", {
                  "mt-12 h-[720px] -translate-y-12 xl:mt-0":
                    !user?.isMembership,
                })}
              >
                {packageContent}
              </div>
            );
          })()}
        </div>
      </div>
      {/* Contact us */}
      {!user?.isMembership && (
        <div className="card-border-5 background-card-4 mx-auto flex max-w-[1100px] flex-col items-center justify-between rounded-[26px] p-6 backdrop-blur-[104px] backdrop-filter sm:flex-row">
          <div>
            <h3 className="text-2xl font-semibold text-white">
              Agence ou entreprise
            </h3>

            <p className="pt-3 text-sm font-medium text-white">
              Chaque grande équipe porte de grands objectifs.
              <br />
              Nous transformons cette vision en un plan sur mesure pour écrire
              la suite de votre histoire.
            </p>
          </div>

          <a
            className="background-iphone card-border-8 mt-3 w-[250px] cursor-pointer rounded-xl py-2 text-sm font-medium flex-center hover:bg-darkGrey sm:mt-0"
            // href={`mailto:${import.meta.env.VITE_EMAIL_CONTACT}`}
            href="https://www.glowave.app/sales-demo"
            target="_blank"
          >
            Contactez-nous
          </a>
        </div>
      )}

      {(!user?.isMembership || !pricing) && (
        // Button contact us
        <>
          <div className="flex justify-center">
            <div className="group relative mb-[30px] mt-[42px] h-[40px] w-[180px]">
              <button
                onClick={scrollToSection}
                className="background-iphone card-border-8 absolute inset-0 flex w-full items-center justify-between gap-1 rounded-xl px-[18px] py-2 text-sm font-medium transition-all duration-300 group-hover:opacity-0"
              >
                <span>Comparer les plans</span>

                <img
                  src="/assets/arrow-button-icon.svg"
                  alt="Arrow icon"
                  className="transform transition-all duration-300"
                />
              </button>

              <button
                onClick={scrollToSection}
                className="background-iphone card-border-8 absolute inset-0 w-full scale-90 rounded-xl px-[18px] py-2 text-sm font-medium opacity-0 transition-all duration-300 flex-center group-hover:scale-90 group-hover:bg-darkGrey group-hover:opacity-100"
              >
                <span>Comparer les plans</span>
              </button>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-paleLavender">
            Comparez les plans
          </h2>

          <div id="benefitPackages" className="">
            <TableBenefitPackages
              activeTab={activeTab}
              getButtonText={getButtonText}
            />
          </div>
        </>
      )}
    </>
  );
};

export default SubscriptionPricing;
