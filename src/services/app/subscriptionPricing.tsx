import { useState } from "react";
// import { Slider } from "@/components/ui/slider";
import Slider from "@mui/material/Slider";

import { Button } from "@/components/ui/button";

import tags from "@/assets/Tags.svg";

// import { Card } from "@/components/ui/card";
import InfoCard from "./info";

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
    <div className="relative flex min-h-screen items-center justify-center bg-background p-6">
      <div
        className="pointer-events-none absolute left-1/2 top-[210px] z-0 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full"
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
          <h1 className="gradient-text mb-4 text-5xl font-bold drop-shadow-[0_0_16px_rgba(168,85,247,0.7)]">
            Choisissez votre pack
          </h1>
          <p className="text-lg text-[#9D96B0]">Commencez l'aventure GloWave</p>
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
                      : "border-transparent bg-transparent text-[#9D96B0]"
                  }`}
                >
                  Mensuel
                </button>
                <div
                  onClick={() => setIsAnnual(true)}
                  className={`flex cursor-pointer items-center rounded-full p-1 transition-all duration-200 focus:outline-none ${isAnnual ? "border-2 border-[#FFFFFF1F] bg-[rgba(255,255,255,0.08)]" : "border-2 border-transparent bg-transparent"}`}
                >
                  <button
                    className={`rounded-full py-1 pl-3 pr-1 text-base font-medium transition-all duration-200 focus-visible:outline-none ${
                      isAnnual ? "text-white" : "text-[#9D96B0]"
                    }`}
                  >
                    Annuel
                  </button>
                  <button className="ml-1 mr-2 rounded-full border-2 border-[#FFFFFF1F] bg-[#231d2b] px-3 py-1 text-sm font-normal">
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
                <p className="text-4 font-medium text-[#9D96B0]">
                  2 mois offerts avec le paiement annuel
                </p>
              </div>
            </div>
            {/* Member Count Slider */}
            <div className="mb-8">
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
                <div className="">
                  <span className="text-4xl font-bold leading-none text-white">
                    {formatMemberCount(memberCount)}
                  </span>
                  <span className="-mt-1 text-base text-[#9D96B0]">
                    /membre
                  </span>
                </div>
                <div className="">
                  <span className="text-4xl font-bold leading-none text-white">
                    {currentPrice.toFixed(2).replace(".", ",")}€
                  </span>
                  <span className="-mt-1 text-base text-[#9D96B0]">
                    /{isAnnual ? "an" : "mois"}
                  </span>
                </div>
              </div>
            </div>
            <InfoCard />
            {/* CTA Button */}
            <Button className="gradient-button mb-4 w-full rounded-full py-4 text-lg font-semibold shadow-[0_0_16px_2px_rgba(168,85,247,0.25)] transition-all duration-200">
              Essai gratuit 14 jours
            </Button>
            {/* Disclaimer */}
            <p className="mt-[20px] text-center text-sm font-medium text-[#9D96B0]">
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
