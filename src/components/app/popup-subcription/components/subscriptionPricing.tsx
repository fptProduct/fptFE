import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import Slider from "@mui/material/Slider";

import InfoCard from "@/components/app/popup-subcription/components/info";
import ButtonPrimary from "@/components/common/button-primary";

import tags from "@/assets/Tags.svg";
import useHandleError from "@/hooks/use-handle-error";
import { cn } from "@/lib/utils";
import { SUBSCRIPTION_PLAN } from "@/services/app/constants";
import { useMembershipStore } from "@/services/membership/stores";
import { UserActions } from "@/services/user/actions";
import { BuyMemberShipRequest } from "@/services/user/types";

interface SubscriptionPricingProps {
  setCheck?: (check: boolean) => void;
  pricingPlan: number;
  setPricingPlan: (val: number) => void;
  memberCount: number;
  setMemberCount: (val: number) => void;
  classNameContent?: string;
  title?: string;
  className?: string;
  description?: string;
  onComplete?: () => void;
}

const SLIDER_MARKS = [
  1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95,
  100,
];

const marks = SLIDER_MARKS.map((val) => ({
  value: val,
  label: val === 100 ? "100+" : val.toString(),
}));

const SubscriptionPricing = ({
  // setCheck,
  pricingPlan,
  setPricingPlan,
  memberCount,
  setMemberCount,
  classNameContent = "",
  className,
  title,
  description,
  onComplete,
}: SubscriptionPricingProps) => {
  const {
    formState: { isSubmitting: isLoading },
  } = useForm();

  const handleError = useHandleError();
  const { fetchMembership } = useMembershipStore();

  const monthlyPrice = 9.9;
  const annualPrice = monthlyPrice * 10 * memberCount;
  const currentPrice =
    pricingPlan == SUBSCRIPTION_PLAN.YEAR
      ? annualPrice
      : monthlyPrice * memberCount;

  const formatMemberCount = (count: number) => {
    if (count >= 100) return "100+";
    return count.toString();
  };

  const handleSliderChange = (_: any, val: number | number[]) => {
    if (Array.isArray(val)) {
      setMemberCount(val[0]);
    } else {
      setMemberCount(val);
    }
  };

  const onPayments = async () => {
    // setCheck?.(true);
    const dataRequest: BuyMemberShipRequest = {
      totalGlowaves: memberCount.toString(),
      days: pricingPlan.toString(),
    };
    try {
      await UserActions.BuyMemberShip(dataRequest);
      toast.success("Adhésion achetée avec succès");
      fetchMembership();
      onComplete?.();
    } catch (error: any) {
      handleError(error);
    }
  };

  return (
    <div className={cn("w-[390px] sm:w-[460px]", className)}>
      <div className={cn("relative px-8", classNameContent)}>
        <div
          className="bg-glowave-gradient pointer-events-none absolute left-1/2 top-[200px] z-0 h-[400px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full sm:w-[400px]"
          aria-hidden="true"
        />
        <div className="mx-auto w-full max-w-lg">
          {/* Header */}
          <div className="mb-[30px] text-center">
            <div className="font-bold">
              <p
                className={cn(
                  "title-gradient text-center text-[48px] font-bold leading-[52px]",
                )}
              >
                {title}
              </p>
            </div>
            <p className="mt-[10px] text-sm font-medium leading-none text-lavenderGray">
              {description}
            </p>
          </div>

          {/* Pricing Card */}
          <div className="glassmorphism glow-subtle">
            {/* Content */}
            <div className="relative z-10">
              {/* Billing Toggle */}
              <div className="mb-4 flex items-center justify-center">
                <div className="flex items-center gap-1 rounded-full border-2 border-indigoPlum bg-blackViolet p-1">
                  <button
                    onClick={() => setPricingPlan(SUBSCRIPTION_PLAN.MONTH)}
                    className={cn(
                      "rounded-full border-2 px-3 py-2 text-base font-medium transition-all duration-200 hover:bg-shadowPurple focus-visible:outline-none",
                      pricingPlan === SUBSCRIPTION_PLAN.MONTH
                        ? "border-darkLavenderGrey bg-darkIndigo text-white"
                        : "border-transparent bg-transparent text-lavenderGray",
                    )}
                  >
                    Mensuel
                  </button>
                  <div
                    onClick={() => setPricingPlan(SUBSCRIPTION_PLAN.YEAR)}
                    className={cn(
                      "flex cursor-pointer items-center rounded-full p-1 transition-all duration-200 hover:bg-shadowPurple focus:outline-none",
                      pricingPlan === SUBSCRIPTION_PLAN.YEAR
                        ? "border-2 border-darkLavenderGrey bg-darkIndigo"
                        : "border-2 border-transparent bg-transparent",
                    )}
                  >
                    <button
                      className={cn(
                        "rounded-full py-1 pl-3 pr-1 text-base font-medium transition-all duration-200 focus-visible:outline-none",
                        pricingPlan === SUBSCRIPTION_PLAN.YEAR
                          ? "text-white"
                          : "text-lavenderGray",
                      )}
                    >
                      Annuel
                    </button>
                    <button className="ml-1 mr-2 rounded-full border-2 border-darkLavenderGrey bg-shadowPurple px-3 py-1 text-sm font-normal">
                      <span className="gradient-text text-sm font-normal">
                        2 mois offerts
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              {/* Always show 2 months free badge */}
              <div className="mb-6 flex justify-center">
                <div className="flex items-center gap-2 rounded-full border border-lightPurple bg-accent/10 px-4 py-2 text-sm">
                  <img src={tags} alt="tags" />
                  <p className="text-4 font-medium text-lavenderGray">
                    2 mois offerts avec le paiement annuel
                  </p>
                </div>
              </div>
              {/* Member Count Slider */}
              <div className="mb-[30px]">
                <Slider
                  value={memberCount}
                  onChange={handleSliderChange}
                  min={1}
                  max={100}
                  step={null}
                  marks={marks}
                  valueLabelDisplay="off"
                  sx={{
                    color: "#C2A6FF",
                    height: 8,
                    "& .MuiSlider-thumb": {
                      backgroundColor: "#F3EFFF",
                      boxShadow: "0 0 0 0",
                      width: 16,
                      height: 16,
                    },
                    "& .MuiSlider-rail": {
                      color: "#6B5A8E",
                      opacity: 0.3,
                    },
                    "& .MuiSlider-track": {
                      color: "#6B5A8E",
                    },
                    "& .MuiSlider-mark": {
                      backgroundColor: "transparent",
                      opacity: 0.3,
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                    },
                    "& .MuiSlider-markLabel": {
                      color: "#9D96B0",
                      fontWeight: 400,
                      fontSize: 10,
                      marginTop: 2,
                    },
                  }}
                />
                {/* Price Display */}
                <div className="mt-6 flex items-end justify-between">
                  <div className="flex items-end justify-center gap-[2px]">
                    <span className="text-4xl font-bold leading-none text-white">
                      {formatMemberCount(memberCount)}
                    </span>
                    <span className="-mt-1 text-base text-lavenderGray">
                      /membre
                    </span>
                  </div>
                  <div className="flex items-end justify-center gap-1">
                    <span className="text-4xl font-bold leading-none text-white">
                      {currentPrice.toFixed(2).replace(".", ",")}€
                    </span>
                    <span className="-mt-1 text-base text-lavenderGray">
                      /{pricingPlan ? "an" : "mois"}
                    </span>
                  </div>
                </div>
              </div>
              <InfoCard />
              {/* CTA Button */}
              <ButtonPrimary
                title="Essai gratuit 14 jours"
                className="w-full px-5 py-2"
                type="button"
                isLoading={isLoading}
                onClick={onPayments}
              />
              {/* Disclaimer */}
              <p className="mt-[20px] text-center text-sm font-medium text-lavenderGray">
                0€ pour 14 jours, puis{" "}
                {currentPrice.toFixed(2).replace(".", ",")}€ par{" "}
                {pricingPlan ? "an" : "mois"}.<br />
                Annulation possible à tout moment.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPricing;
