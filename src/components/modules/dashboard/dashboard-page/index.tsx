import { useNavigate } from "react-router-dom";

import { useDashboard } from "@/components/layouts/dashboard-layout";
import Button from "@/components/modules/dashboard/dashboard-page/components/button";

import { RouteNames } from "@/services/app/route-names";

import NavBar from "../_components/navbar";
import ChartKpi from "../statistiques-page/chart-kpi";

import { chartKpiData } from "./chart-kpi-data";

const DashboardPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const navigate = useNavigate();

  const handleCreateGlowave = () => {
    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=glowave`,
    );
  };

  const handleCreateNotification = () => {
    navigate(`${RouteNames.Notifications}`);
  };

  const handleOrderCard = () => {
    console.log("Commander une carte PVC");
  };

  const handleSponsorship = () => {
    navigate(RouteNames.Sponsorship);
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <p className="text-lg font-semibold">Dashboard</p>
      </NavBar>
      <div className="px-3 pb-16 pt-3 lg:pb-3">
        <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
          {chartKpiData.map((item, index) => (
            <div
              key={index}
              className="card-border-2 card-border-5 rounded-[18px] p-[10px]"
            >
              <ChartKpi key={index} {...item} index={index} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 px-3 pb-6 md:grid-cols-2 lg:grid-cols-4">
          <Button
            key="create-glowave"
            title="Créer une GloWave ou modèle"
            onClick={handleCreateGlowave}
          />
          <Button
            key="create-notification"
            title="Créer une notification"
            onClick={handleCreateNotification}
          />
          <Button
            key="order-card"
            title="Commander une carte PVC"
            onClick={handleOrderCard}
          />
          <Button
            key="sponsorship"
            title="Parrainage"
            onClick={handleSponsorship}
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
