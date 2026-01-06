import { useEffect, useRef, useState } from "react";

import CommonButton from "@/components/common/button";

import { basicData, freeData, premiumData } from "./package-data";

type PlanType = "Free" | "Basic" | "Premium";
type TabType = "Monthly" | "Annually";

type GetButtonText = (plan: PlanType, type: "monthly" | "yearly") => string;

interface TableBenefitPackagesProps {
  activeTab: TabType;
  getButtonText: GetButtonText;
}

const TableBenefitPackages = ({
  activeTab,
  getButtonText,
}: TableBenefitPackagesProps) => {
  type IconType = "check" | "whiteCheck" | "cancel";

  const iconMap: Record<IconType, string> = {
    check: "/assets/check-icon.svg",
    whiteCheck: "/assets/check-white-icon.svg",
    cancel: "/assets/cancel-icon.svg",
  };

  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const stickyHeaderRef = useRef<HTMLDivElement>(null);
  const freeSentinelRef = useRef<HTMLDivElement>(null);
  const basicSentinelRef = useRef<HTMLDivElement>(null);
  const premiumSentinelRef = useRef<HTMLDivElement>(null);

  const [showStickyHeader, setShowStickyHeader] = useState(false);

  const billingPeriod = activeTab === "Monthly" ? "monthly" : "yearly";

  const scrollToPackages = () => {
    const element = document.getElementById("packagesSection");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  /**
   * ✅ Detect VERTICAL scroll
   * Sticky header is shown only when the table headers
   * have been scrolled out of the viewport at the top
   * (boundingClientRect.top < 0) — meaning the headers
   * have passed above the screen
   */
  useEffect(() => {
    const freeSentinel = freeSentinelRef.current;
    const basicSentinel = basicSentinelRef.current;
    const premiumSentinel = premiumSentinelRef.current;

    if (!freeSentinel || !basicSentinel || !premiumSentinel) return;

    const checkHeadersOutOfView = () => {
      // Check if all headers have scrolled out of the viewport (above the screen)
      // Only show sticky header when ALL headers have top < 0
      const freeRect = freeSentinel.getBoundingClientRect();
      const basicRect = basicSentinel.getBoundingClientRect();
      const premiumRect = premiumSentinel.getBoundingClientRect();

      const allHeadersScrolledUp =
        freeRect.top < 0 && basicRect.top < 0 && premiumRect.top < 0;

      setShowStickyHeader(allHeadersScrolledUp);
    };

    // Run check immediately on mount
    checkHeadersOutOfView();

    // Listen to window scroll to continuously update state
    const handleScroll = () => {
      checkHeadersOutOfView();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Also use IntersectionObserver to detect when sentinels/enter or leave the viewport
    const observerOptions = {
      threshold: 0,
      rootMargin: "0px 0px 0px 0px",
    };

    const observer = new IntersectionObserver(() => {
      checkHeadersOutOfView();
    }, observerOptions);

    observer.observe(freeSentinel);
    observer.observe(basicSentinel);
    observer.observe(premiumSentinel);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  // Sync HORIZONTAL scroll between table & sticky header (two-way)
  useEffect(() => {
    if (!showStickyHeader) return;

    const container = scrollContainerRef.current;
    const sticky = stickyHeaderRef.current;
    if (!container || !sticky) return;

    // Flag to prevent infinite loop while syncing scroll positions
    let isSyncing = false;

    // Sync scroll from main table to sticky header
    const handleContainerScroll = () => {
      if (isSyncing) return;
      isSyncing = true;
      sticky.scrollLeft = container.scrollLeft;
      requestAnimationFrame(() => {
        isSyncing = false;
      });
    };

    // Sync scroll from sticky header to main table
    const handleStickyScroll = () => {
      if (isSyncing) return;
      isSyncing = true;
      container.scrollLeft = sticky.scrollLeft;
      requestAnimationFrame(() => {
        isSyncing = false;
      });
    };

    container.addEventListener("scroll", handleContainerScroll, {
      passive: true,
    });
    sticky.addEventListener("scroll", handleStickyScroll, { passive: true });

    // Sync initial scroll position
    handleContainerScroll();

    return () => {
      container.removeEventListener("scroll", handleContainerScroll);
      sticky.removeEventListener("scroll", handleStickyScroll);
    };
  }, [showStickyHeader]);

  return (
    <div className="w-full pb-10">
      {/* STICKY HEADER */}
      {showStickyHeader && (
        <div
          ref={stickyHeaderRef}
          className="sticky top-[57px] z-[999] overflow-x-auto bg-blackViolet [-ms-overflow-style:none] [scrollbar-width:none] md:top-[56px] [&::-webkit-scrollbar]:hidden"
        >
          <div className="mx-auto flex w-[1052px] min-w-[1052px]">
            <p className="flex flex-1 flex-col">
              <div className="p-6 text-2xl font-bold">Free</div>
              <div className="border" />
            </p>

            <p className="flex flex-1 flex-col">
              <div className="p-6 text-2xl font-bold">Basic</div>
              <div className="border" />
            </p>

            <div className="banner-gradient flex flex-1 rounded-t-[26px] p-[2px]">
              <p className="-mb-[2px] flex flex-1 flex-col rounded-t-[26px] bg-black">
                <div className="p-6 text-2xl font-bold">Premium</div>
                <div className="border" />
              </p>
            </div>
          </div>
        </div>
      )}

      {/* HORIZONTAL SCROLL CONTAINER */}
      <div ref={scrollContainerRef} className="overflow-x-auto pt-[58px]">
        <div className="mx-auto flex w-[1052px] min-w-[1052px]">
          {/* ===== FREE ===== */}
          <div className="flex-1">
            <div className="top-0 z-10">
              <h3 className="p-6 text-2xl font-bold">Free</h3>
              <div className="border" />
              {/* FREE SENTINEL – Detect when Free header enters/leaves the viewport */}
              <div ref={freeSentinelRef} className="-mt-[1px] h-[1px]" />
            </div>

            {freeData?.items.map((item) => (
              <div key={item.category}>
                <h3 className="px-6 py-3 text-2xl font-bold">
                  {item.category}
                </h3>
                <div className="border" />
                {item.features.map((feature, index) => (
                  <div key={index}>
                    <div className="flex gap-2 px-6 py-3">
                      <img src={iconMap[feature.icon]} alt="" className="w-3" />
                      <span
                        className={
                          feature.icon === "cancel"
                            ? "text-sm font-medium text-lavenderGray"
                            : "text-sm font-medium text-white"
                        }
                      >
                        {feature.text}
                      </span>
                    </div>
                    <div className="border" />
                  </div>
                ))}
              </div>
            ))}

            <div className="m-6">
              <button
                onClick={scrollToPackages}
                className="background-iphone card-border-8 w-full rounded-xl p-2 hover:bg-darkGrey"
              >
                {getButtonText("Free", billingPeriod)}
              </button>
            </div>
          </div>

          {/* ===== BASIC ===== */}
          <div className="flex-1">
            <div className="top-0 z-10">
              <h3 className="p-6 text-2xl font-bold">Basic</h3>
              <div className="border" />
              {/* 🔴 BASIC SENTINEL – Detect when Basic header enters/leaves the viewport */}
              <div ref={basicSentinelRef} className="-mt-[1px] h-[1px]" />
            </div>

            {basicData?.items.map((item) => (
              <div key={item.category}>
                <div className="select-none px-6 py-3 text-2xl font-bold opacity-0">
                  {item.category}
                </div>
                <div className="border" />
                {item.features.map((feature, index) => (
                  <div key={index}>
                    <div className="flex gap-2 px-6 py-3">
                      <img src={iconMap[feature.icon]} alt="" className="w-3" />
                      <span
                        className={
                          feature.icon === "cancel"
                            ? "text-sm font-medium text-lavenderGray"
                            : "text-sm font-medium text-white"
                        }
                      >
                        {feature.text}
                      </span>
                    </div>
                    <div className="border" />
                  </div>
                ))}
              </div>
            ))}

            <div className="m-6">
              <button
                onClick={scrollToPackages}
                className="background-iphone card-border-8 w-full rounded-xl p-2 hover:bg-darkGrey"
              >
                {getButtonText("Basic", billingPeriod)}
              </button>
            </div>
          </div>

          {/* ===== PREMIUM ===== */}
          <div className="banner-gradient flex flex-1 -translate-y-[2px] rounded-[26px] p-[2px]">
            <div className="flex-1 rounded-[26px] bg-black">
              <div className="top-0 z-10 rounded-[26px]">
                <h3 className="p-6 text-2xl font-bold">Premium</h3>
                <div className="border" />
                {/* PREMIUM SENTINEL – Detect when Premium header enters/leaves the viewport */}
                <div ref={premiumSentinelRef} className="-mt-[1px] h-[1px]" />
              </div>

              {premiumData?.items.map((item) => (
                <div key={item.category}>
                  <div className="select-none px-6 py-3 text-2xl font-bold opacity-0">
                    {item.category}
                  </div>
                  <div className="border" />
                  {item.features.map((feature, index) => (
                    <div key={index}>
                      <div className="flex gap-2 px-6 py-3">
                        <img
                          src={iconMap[feature.icon]}
                          alt=""
                          className="w-3"
                        />
                        <span className="text-sm font-medium text-white">
                          {feature.text}
                        </span>
                      </div>
                      <div className="border" />
                    </div>
                  ))}
                </div>
              ))}

              <div className="m-6">
                <CommonButton
                  onClick={scrollToPackages}
                  variant="primary"
                  className="w-full"
                >
                  {getButtonText("Premium", billingPeriod)}
                </CommonButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TableBenefitPackages;
