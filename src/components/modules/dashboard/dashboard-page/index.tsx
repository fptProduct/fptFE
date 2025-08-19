import { useDashboard } from "@/components/layouts/dashboard-layout";
import Button from "@/components/modules/dashboard/dashboard-page/components/button";

import NavBar from "../_components/navbar";
import ChartKpi from "../statistiques-page/chart-kpi";

import { chartKpiData } from "./chart-kpi-data";

const buttonTitles = [
  "Créer une GloWave ou modèle",
  "Créer une notification",
  "Commander une carte PVC",
  "Parrainage",
];

const DashboardPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <p className="text-lg font-semibold">Dashboard</p>
      </NavBar>
      <div className="px-3 pb-16 pt-3 lg:pb-3">
        <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
          {chartKpiData.map((item, index) => (
            <div className="card-border-2 card-border-5 rounded-[18px] p-[10px]">
              <ChartKpi key={index} {...item} index={index} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 px-3 pb-6 md:grid-cols-2 lg:grid-cols-4">
          {buttonTitles.map((title) => (
            <Button key={title} title={title} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
