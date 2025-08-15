import AppIcon from "@/components/app/app-icon";
import CommonButton from "@/components/common/button";
import { useDashboard } from "@/components/layouts/dashboard-layout";

import NavBar from "../_components/navbar";

import ChartDashboard from "./chart";
import ChartAnalytic from "./chart-analytic";
import ChartKpi from "./chart-kpi";
import { chartKpiData } from "./chart-kpi-data";
import { chartsData } from "./charts-data";

const Statistics = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <div className="flex w-full items-center justify-between">
          <p className="text-base font-normal">Parrainage</p>
          <CommonButton variant="primary">
            <div className="text-white">
              <AppIcon src="/assets/add-user-icon.svg" width={18} height={18} />
            </div>
            Parrainer
          </CommonButton>
        </div>
      </NavBar>

      <div className="mb-16 mt-[72px] lg:mb-2">
        <div className="grid grid-cols-1 gap-4 p-3 lg:grid-cols-2">
          {chartsData.map((block) => (
            <div className="card-border-2 card-border-5 rounded-[18px] p-[10px]">
              <ChartDashboard
                key={block.title}
                title={block.title}
                stats={block.stats}
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 p-3 lg:grid-cols-2">
          {chartKpiData.map((item, index) => (
            <div className="card-border-2 card-border-5 rounded-[18px] p-[10px]">
              <ChartKpi key={index} {...item} index={index} />
            </div>
          ))}
        </div>

        <div className="p-3">
          <div className="card-border-2 card-border-5 rounded-[18px] p-[10px]">
            <h2 className="mb-2 text-lg font-semibold text-lavenderGray">
              Widgets
            </h2>
            <ChartAnalytic />
          </div>
        </div>
      </div>
    </>
  );
};

export default Statistics;
