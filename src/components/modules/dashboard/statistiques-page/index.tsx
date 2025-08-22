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
        <p className="text-lg font-semibold">Statistique</p>
      </NavBar>

      <div className="px-3 pb-16 lg:pb-0">
        <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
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

        <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
          {chartKpiData.map((item, index) => (
            <ChartKpi key={index} {...item} index={index} />
            // <div className="card-border-2 card-border-5 rounded-[18px] p-[10px]">
            // </div>
          ))}
        </div>

        <div className="py-3">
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
