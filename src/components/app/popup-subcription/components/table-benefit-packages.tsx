import { useEffect, useRef, useState } from "react";

import CommonButton from "@/components/common/button";

import { formatPackageName } from "@/utils/format-package-name";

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
  const freeHeaderRef = useRef<HTMLDivElement>(null);
  const basicHeaderRef = useRef<HTMLDivElement>(null);
  const premiumHeaderRef = useRef<HTMLDivElement>(null);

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
   * have been completely scrolled out of the viewport at the top
   * (boundingClientRect.bottom < 0) — meaning the entire headers
   * including padding and border have passed above the screen
   */
  useEffect(() => {
    const freeHeader = freeHeaderRef.current;
    const basicHeader = basicHeaderRef.current;
    const premiumHeader = premiumHeaderRef.current;

    if (!freeHeader || !basicHeader || !premiumHeader) return;

    const checkHeadersOutOfView = () => {
      // Check if all headers have completely scrolled out of the viewport
      // Use bottom instead of top to ensure the entire header (including padding/border) is out of view
      // Only show sticky header when ALL headers have bottom < 0
      const freeRect = freeHeader.getBoundingClientRect();
      const basicRect = basicHeader.getBoundingClientRect();
      const premiumRect = premiumHeader.getBoundingClientRect();

      const allHeadersScrolledUp =
        freeRect.bottom < 0 && basicRect.bottom < 0 && premiumRect.bottom < 0;

      setShowStickyHeader(allHeadersScrolledUp);
    };

    // Run check immediately on mount
    checkHeadersOutOfView();

    // Listen to window scroll to continuously update state
    const handleScroll = () => {
      checkHeadersOutOfView();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    // Also use IntersectionObserver to detect when headers enter or leave the viewport
    const observerOptions = {
      threshold: 0,
      rootMargin: "0px 0px 0px 0px",
    };

    const observer = new IntersectionObserver(() => {
      checkHeadersOutOfView();
    }, observerOptions);

    observer.observe(freeHeader);
    observer.observe(basicHeader);
    observer.observe(premiumHeader);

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
            <div className="flex flex-1 flex-col">
              <p className="p-6 text-2xl font-bold">Free</p>
              <div className="mt-[2px] border" />
            </div>

            <div className="flex flex-1 flex-col">
              <p className="p-6 text-2xl font-bold">
                {formatPackageName("BASIC")}
              </p>
              <div className="mt-[2px] border" />
            </div>

            <div className="banner-gradient flex flex-1 rounded-t-[26px] p-[2px]">
              <div className="-mb-[2px] flex flex-1 flex-col rounded-t-[26px] bg-black">
                <p className="p-6 text-2xl font-bold">
                  {formatPackageName("PREMIUM")}
                </p>
                <div className="border" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* HORIZONTAL SCROLL CONTAINER */}
      <div ref={scrollContainerRef} className="overflow-x-auto pt-[58px]">
        <div className="mx-auto flex w-[1052px] min-w-[1052px]">
          {/* ===== FREE ===== */}
          <div className="flex-1">
            <div ref={freeHeaderRef} className="top-0 z-10">
              <h3 className="p-6 text-2xl font-bold">Free</h3>
              <div className="border" />
            </div>

            {freeData?.items.map((item) => (
              <div key={item.category}>
                <h3 className="px-6 py-3 text-2xl font-bold">
                  {item.category}
                </h3>
                <div className="border" />
                {item.features.map((feature, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-2 px-6 py-3">
                      <img
                        src={iconMap[feature.icon]}
                        alt=""
                        className="mt-1 w-3 shrink-0"
                      />
                      <span
                        className={
                          feature.icon === "cancel"
                            ? "whitespace-pre-line text-sm font-medium text-lavenderGray"
                            : "whitespace-pre-line text-sm font-medium text-white"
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
            <div ref={basicHeaderRef} className="top-0 z-10">
              <h3 className="p-6 text-2xl font-bold">
                {formatPackageName("BASIC")}
              </h3>
              <div className="border" />
            </div>

            {basicData?.items.map((item) => (
              <div key={item.category}>
                <div className="select-none px-6 py-3 text-2xl font-bold opacity-0">
                  {item.category}
                </div>
                <div className="border" />
                {item.features.map((feature, index) => (
                  <div key={index}>
                    <div className="flex items-start gap-2 px-6 py-3">
                      <img
                        src={iconMap[feature.icon]}
                        alt=""
                        className="mt-1 w-3 shrink-0"
                      />
                      <span
                        className={
                          feature.icon === "cancel"
                            ? "whitespace-pre-line text-sm font-medium text-lavenderGray"
                            : "whitespace-pre-line text-sm font-medium text-white"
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
              <div ref={premiumHeaderRef} className="top-0 z-10 rounded-[26px]">
                <h3 className="p-6 text-2xl font-bold">
                  {formatPackageName("PREMIUM")}
                </h3>
                <div className="border" />
              </div>

              {premiumData?.items.map((item) => (
                <div key={item.category}>
                  <div className="select-none px-6 py-3 text-2xl font-bold opacity-0">
                    {item.category}
                  </div>
                  <div className="border" />
                  {item.features.map((feature, index) => (
                    <div key={index}>
                      <div className="flex items-start gap-2 px-6 py-3">
                        <img
                          src={iconMap[feature.icon]}
                          alt=""
                          className="mt-1 w-3 shrink-0"
                        />
                        <span className="whitespace-pre-line text-sm font-medium text-white">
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
