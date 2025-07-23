import { useState } from "react";
import { useForm } from "react-hook-form";
import Slider from "@mui/material/Slider";

import ButtonPrimary from "@/components/common/button-primary";
import TitleCommon from "@/components/common/title";

import tags from "@/assets/Tags.svg";
import InfoCard from "@/services/app/info";

const SLIDER_MARKS = [
  1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95,
  100,
];

const marks = SLIDER_MARKS.map((val) => ({
  value: val,
  label: val === 100 ? "100+" : val.toString(),
}));

const SubscriptionPricing = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [memberCount, setMemberCount] = useState(1);
  const {
    formState: { isSubmitting: isLoading },
  } = useForm();

  const monthlyPrice = 9.9;
  const annualPrice = monthlyPrice * 10 * memberCount; // 2 months free, nhân số thành viên
  const currentPrice = isAnnual ? annualPrice : monthlyPrice * memberCount;

  const formatMemberCount = (count: number) => {
    if (count >= 100) return "100+";
    return count.toString();
  };

  // Khi kéo slider, chỉ cho phép chọn đúng các mốc
  const handleSliderChange = (_: any, val: number | number[]) => {
    if (Array.isArray(val)) {
      setMemberCount(val[0]);
    } else {
      setMemberCount(val);
    }
  };

  return (
    <div className="relative flex w-full items-center justify-center bg-background px-8 sm:px-0 md:w-[400px]">
      <div
        className="pointer-events-none absolute left-1/2 top-[200px] z-0 h-[400px] w-[390px] -translate-x-1/2 -translate-y-1/2 rounded-full sm:w-[400px]"
        style={{
          background:
            "radial-gradient(circle, rgba(141,59,255,0.32) 0%, rgba(141,59,255,0.12) 40%, rgba(141,59,255,0.01) 70%, transparent 100%)",
          filter: "blur(4px)",
        }}
        aria-hidden="true"
      />
      <div className="mx-auto w-full max-w-lg">
        {/* Header */}
        <div className="mb-[30px] text-center">
          <TitleCommon title="Choisir un abonnement" className="text-[48px]" />
          <p className="mt-[10px] text-sm font-medium leading-none text-lavenderGray">
            Commencez l'aventure GloWave
          </p>
        </div>

        {/* Pricing Card */}
        <div className="glassmorphism glow-subtle">
          {/* Purple circle background - small, behind toggle */}
          {/* <div
            className="pointer-events-none absolute left-1/2 top-[72px] z-0 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(141,59,255,0.32) 0%, rgba(141,59,255,0.12) 40%, rgba(141,59,255,0.01) 70%, transparent 100%)",
              filter: "blur(4px)",
            }}
            aria-hidden="true"
          /> */}
          {/* Content */}
          <div className="relative z-10">
            {/* Billing Toggle */}
            <div className="mb-4 flex items-center justify-center">
              <div className="flex items-center rounded-full border-2 border-[#3b2854] bg-[#0F0915] p-1">
                <button
                  onClick={() => setIsAnnual(false)}
                  className={`rounded-full border-2 px-3 py-2 text-base font-medium transition-all duration-200 focus-visible:outline-none ${
                    !isAnnual
                      ? "border-[#3b2854] bg-[rgba(255,255,255,0.08)] text-white"
                      : "border-transparent bg-transparent text-lavenderGray"
                  }`}
                >
                  Mensuel
                </button>
                <div
                  onClick={() => setIsAnnual(true)}
                  className={`flex cursor-pointer items-center rounded-full p-1 transition-all duration-200 focus:outline-none ${isAnnual ? "border-2 border-whisperWhite bg-[rgba(255,255,255,0.08)]" : "border-2 border-transparent bg-transparent"}`}
                >
                  <button
                    className={`rounded-full py-1 pl-3 pr-1 text-base font-medium transition-all duration-200 focus-visible:outline-none ${
                      isAnnual ? "text-white" : "text-lavenderGray"
                    }`}
                  >
                    Annuel
                  </button>
                  <button className="ml-1 mr-2 rounded-full border-2 border-whisperWhite bg-[#231d2b] px-3 py-1 text-sm font-normal">
                    <span
                      className="text-sm font-normal"
                      style={{
                        lineHeight: "1.5",
                        backgroundImage:
                          "linear-gradient(to bottom, #8D3BFF, #C2A6FF)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      2 mois offerts
                    </span>
                  </button>
                </div>
              </div>
            </div>
            {/* Always show 2 months free badge */}
            <div className="mb-6 flex justify-center">
              <div className="flex items-center gap-2 rounded-full border border-[#A673FF] bg-accent/10 px-4 py-2 text-sm">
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
                    // border: "4px solid #F3EFFF",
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
                    /{isAnnual ? "an" : "mois"}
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
            />
            {/* Disclaimer */}
            <p className="mt-[20px] text-center text-sm font-medium text-lavenderGray">
              0€ pour 14 jours, puis {currentPrice.toFixed(2).replace(".", ",")}
              € par {isAnnual ? "an" : "mois"}.<br />
              Annulation possible à tout moment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionPricing;
