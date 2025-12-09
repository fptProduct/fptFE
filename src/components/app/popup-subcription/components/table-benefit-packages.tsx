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

  const scrollToPackages = () => {
    const element = document.getElementById("packagesSection");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const billingPeriod = activeTab === "Monthly" ? "monthly" : "yearly";

  return (
    <>
      {/* <div className="bg-custom sticky top-0 z-10 mb-1 h-[58px]"></div> */}
      <div className="w-full overflow-x-auto pb-10 pt-[58px]">
        <div className="mx-auto flex w-[1052px]">
          {/* Column Free */}
          <div className="flex-1">
            <div className="sticky top-0 z-10">
              <h3 className="p-6 text-2xl font-bold">Free</h3>
              <div className="border"></div>
            </div>
            {freeData?.items.map((item) => (
              <div key={item.category}>
                <h3 className="px-6 py-3 text-2xl font-bold">
                  {item.category}
                </h3>
                <div className="border"></div>
                {item.features.map((feature, index) => (
                  <div key={index}>
                    <div className="flex gap-2 px-6 py-3">
                      <img
                        src={iconMap[feature.icon]}
                        alt="icon"
                        className="w-3"
                      />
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
                    <div className="border"></div>
                  </div>
                ))}
              </div>
            ))}
            <div className="flex-center">
              <button
                onClick={scrollToPackages}
                className="background-iphone card-border-8 m-6 w-full rounded-xl p-2 hover:bg-darkGrey"
              >
                {getButtonText("Free", billingPeriod)}
              </button>
            </div>
          </div>

          {/* Column Basic */}
          <div className="flex-1">
            <div className="sticky top-0 z-10">
              <h3 className="p-6 text-2xl font-bold">Basic</h3>
              <div className="border"></div>
            </div>
            {basicData?.items.map((item) => (
              <div key={item.category}>
                <div className="select-none px-6 py-3 text-2xl font-bold opacity-0">
                  {item.category}
                </div>
                <div className="border"></div>
                {item.features.map((feature, index) => (
                  <div key={index}>
                    <div className="flex gap-2 px-6 py-3">
                      <img
                        src={iconMap[feature.icon]}
                        alt="icon"
                        className="w-3"
                      />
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
                    <div className="border"></div>
                  </div>
                ))}
              </div>
            ))}

            <div className="flex-center">
              <button
                onClick={scrollToPackages}
                className="background-iphone card-border-8 m-6 w-full rounded-xl p-2 hover:bg-darkGrey"
              >
                {getButtonText("Basic", billingPeriod)}
              </button>
            </div>
          </div>

          {/* Column Premium */}
          <div className="banner-gradient flex flex-1 -translate-y-[1.5px] rounded-[26px] p-[2px]">
            <div className="flex-1 rounded-[26px] bg-black">
              <div className="sticky top-0 z-10 rounded-[26px]">
                <h3 className="p-6 text-2xl font-bold">Premium</h3>
                <div className="border"></div>
              </div>
              {premiumData?.items.map((item) => (
                <div key={item.category}>
                  <div className="select-none px-6 py-3 text-2xl font-bold opacity-0">
                    {item.category}
                  </div>
                  <div className="border"></div>
                  {item.features.map((feature, index) => (
                    <div key={index}>
                      <div className="flex gap-2 px-6 py-3">
                        <img
                          src={iconMap[feature.icon]}
                          alt="icon"
                          className="w-3"
                        />
                        <span className="text-sm font-medium text-white">
                          {feature.text}
                        </span>
                      </div>
                      <div className="border"></div>
                    </div>
                  ))}
                </div>
              ))}

              <div className="flex-center">
                <CommonButton
                  onClick={scrollToPackages}
                  className="m-6 w-full py-1"
                  variant="primary"
                >
                  {getButtonText("Premium", billingPeriod)}
                </CommonButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TableBenefitPackages;
