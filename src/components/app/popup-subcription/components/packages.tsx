import CommonButton from "@/components/common/button";

import { cn } from "@/lib/utils";
import { DEFAULT_PLAN_PRICES } from "@/services/membership/plan-config";
import { formatEuroIntl } from "@/utils/format-currency";

import AppIcon from "../../app-icon";

type Packages = "Free" | "Basic" | "Premium";

interface PackagesProps {
  title: string;
  price: number;
  description: string;
  subDescription?: string;
  buttonText: string;
  features: string[];
  className?: string;
  badge?: string;
  badgeDiscount?: string;
  type?: Packages;
  onSelect?: (type: Packages) => void;
  stripeDiscount?: {
    paymentType: "MONTHLY" | "YEARLY";
    discount: number;
  }[];
  billingType?: "Monthly" | "Annually";
}

const Packages = ({
  title,
  price,
  description,
  subDescription,
  buttonText,
  features,
  className = "",
  // badge,
  badgeDiscount,
  type = "Free",
  onSelect,
  stripeDiscount,
  billingType = "Monthly",
}: PackagesProps) => {
  // Calculate discounted price if stripeDiscount exists
  const calculateDiscountedPrice = (
    originalPrice: number,
    billingType: "Monthly" | "Annually",
  ): number => {
    if (!stripeDiscount || stripeDiscount.length === 0) return originalPrice;

    // Find the discount for the current billing type
    const paymentType = billingType === "Monthly" ? "MONTHLY" : "YEARLY";
    const discountInfo = stripeDiscount.find(
      (d) => d.paymentType === paymentType,
    );

    if (!discountInfo?.discount) return originalPrice;

    const priceNum = price;
    const discountPercentage = discountInfo.discount / 100;
    const discountedPrice = priceNum * (1 - discountPercentage);

    return discountedPrice;
  };

  const discountedPrice = calculateDiscountedPrice(price, billingType);
  const isPricingDiscountEnabled =
    String(
      import.meta.env.VITE_ENABLE_PRICING_DISCOUNT ?? "false",
    ).toLowerCase() === "true";

  const planPriceKey =
    type === "Basic"
      ? billingType === "Monthly"
        ? "basic-monthly"
        : "basic-yearly"
      : type === "Premium"
        ? billingType === "Monthly"
          ? "premium-monthly"
          : "premium-yearly"
        : null;

  const launchOriginalPrice = planPriceKey
    ? DEFAULT_PLAN_PRICES[planPriceKey]
    : null;
  const hasLaunchDiscount =
    type !== "Free" &&
    isPricingDiscountEnabled &&
    launchOriginalPrice !== null &&
    price < launchOriginalPrice;

  // Calculate hasDiscount for use in multiple places
  const paymentType = billingType === "Monthly" ? "MONTHLY" : "YEARLY";
  const discountInfo = stripeDiscount?.find(
    (d) => d.paymentType === paymentType,
  );
  const hasStripeDiscount = Boolean(
    discountInfo?.discount && discountInfo.discount > 0,
  );
  const hasDiscount = hasStripeDiscount || hasLaunchDiscount;
  const originalPriceToDisplay = hasStripeDiscount
    ? price
    : hasLaunchDiscount
      ? (launchOriginalPrice as number)
      : price;
  const discountedPriceToDisplay = hasStripeDiscount ? discountedPrice : price;
  const isYourSubscription = buttonText === "Votre abonnement";

  return (
    <div
      className={cn(
        "card-border-5 background-card-4 rounded-[26px] backdrop-blur-[104px] backdrop-filter",
        className,
      )}
    >
      <div className="p-6 xl:p-4 2xl:p-6">
        <div className="flex flex-wrap items-start justify-between">
          <h3 className="text-[29px] font-bold leading-[30px] text-white 2xl:text-3xl">
            {title}
          </h3>
          <div>
            {/* {badge && (
              <div className="background-purple gap-[2px] rounded-full border-1 border-lightPurple px-2 py-[6px] text-sm font-normal flex-center">
                <div className="text-lightPurple">
                  <AppIcon src="/assets/check-percent-icon.svg#id" />
                </div>
                <span className="gradient-text text-sm font-medium">
                  {badge}
                </span>
              </div>
            )} */}
            {badgeDiscount && (
              <div className="background-green mt-1 flex items-center gap-[2px] rounded-full border-1 border-Green px-2 py-[6px] text-sm font-normal">
                <div className="text-Green">
                  <AppIcon src="/assets/check-percent-icon.svg#id" />
                </div>
                <span className="text-sm font-medium text-Green">
                  {badgeDiscount}
                </span>
              </div>
            )}
          </div>
        </div>
        {(() => {
          // Keep Free price area height aligned with discounted cards
          if (type === "Free" && isPricingDiscountEnabled) {
            return (
              <div className="flex flex-col pt-3 sm:flex-row md:flex-col xl:flex-col">
                <div className="flex items-end gap-[6px] opacity-0">
                  <p className="text-base font-medium text-lavenderGray line-through">
                    0€
                  </p>
                </div>
                <div className="flex items-end gap-[6px]">
                  <p className="text-3xl font-medium text-white">
                    {formatEuroIntl(price)}€
                  </p>
                  <p className="text-base font-medium text-lavenderGray">
                    {description}
                  </p>
                </div>
              </div>
            );
          }

          return hasDiscount ? (
            <div className="flex flex-col pt-3 sm:flex-row md:flex-col xl:flex-col">
              {/* Original price with strikethrough */}
              <div className="flex items-end gap-[6px]">
                <p className="text-base font-medium text-lavenderGray line-through">
                  {formatEuroIntl(originalPriceToDisplay)}€
                </p>
                {/* <p className="text-base font-medium text-lavenderGray">
                  {description}
                </p> */}
              </div>
              {/* Discounted price */}
              <div className="flex items-end gap-[6px]">
                <p className="text-3xl font-medium text-white">
                  {formatEuroIntl(discountedPriceToDisplay) + "€"}
                </p>
                <p className="text-base font-medium text-lavenderGray">
                  {description}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex items-end gap-[6px] pt-3">
                <p className="text-3xl font-medium text-white">
                  {formatEuroIntl(price)}€
                </p>
                <p className="text-base font-medium text-lavenderGray">
                  {description}
                </p>
              </div>
            </>
          );
        })()}

        {subDescription && (
          <p className="pb-4 pt-1 text-sm font-medium text-lavenderGray">
            {subDescription}
          </p>
        )}
        {!subDescription && (
          <div
            className={cn(
              "min-h-10",
              type === "Free" &&
                billingType === "Monthly" &&
                isPricingDiscountEnabled &&
                // "min-h-[88px] lg:min-h-[79px] 2xl:min-h-[81px]",
                "min-h-10",
              type === "Free" &&
                isPricingDiscountEnabled &&
                billingType !== "Monthly" &&
                // "min-h-10 md:min-h-[116px] lg:min-h-[109px] 2xl:min-h-[116px]",
                "min-h-10",
            )}
          ></div>
        )}

        {type === "Premium" ? (
          <CommonButton
            className="w-full py-1"
            variant="primary"
            onClick={() => onSelect?.(type)}
          >
            {buttonText}
          </CommonButton>
        ) : (
          <button
            className={cn(
              "background-iphone card-border-8 w-full rounded-xl py-2",
              isYourSubscription
                ? "disabled:cursor-not-allowed disabled:opacity-50"
                : "hover:bg-[#5A4A6F]",
            )}
            type="button"
            disabled={isYourSubscription}
            onClick={() => !isYourSubscription && onSelect?.(type)}
          >
            {buttonText}
          </button>
        )}
      </div>

      <div className="fading-line"></div>

      <div className="space-y-4 p-4 2xl:p-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-3">
            <img src="/assets/check-icon.svg" alt="check-icon" />
            <span className="text-sm font-medium leading-[120%] tracking-[-4.5%] text-paleLavender">
              {feature}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Packages;
