import { useDashboard } from "@/components/layouts/dashboard-layout";

import NavBar from "../_components/navbar";

import AudienceStatistics from "./audience-statistics";
import ChartAnalytic from "./chart-analytic";
import ChartKpi from "./chart-kpi";
import { chartKpiData } from "./chart-kpi-data";
import ExchangeStatistics from "./exchange-statistics";
import NotificationStatistics from "./notification-statistics";
import SavingsStatistics from "./savings-statistics";

const Statistics = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <p className="text-lg font-semibold">Statistique</p>
      </NavBar>

      <div className="px-3 pb-16 lg:pb-0">
        <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
          <AudienceStatistics />
          <SavingsStatistics />
          <NotificationStatistics />
          <ExchangeStatistics />
        </div>

        <div className="grid grid-cols-1 gap-4 py-3 lg:grid-cols-2">
          {chartKpiData.map((item, index) => (
            <ChartKpi key={index} {...item} index={index} />
          ))}
        </div>

        <div className="py-3">
          <h2 className="mb-2 text-lg font-semibold text-lavenderGray">
            Widgets
          </h2>
          <ChartAnalytic />
        </div>
      </div>
    </>
  );
};

export default Statistics;
