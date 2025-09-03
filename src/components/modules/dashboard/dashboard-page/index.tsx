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

  const onCreateGlowave = () => {
    navigate(
      `${RouteNames.MesGloWave}/${RouteNames.CreateMesGlowave}?mode=glowave`,
    );
  };

  const onCreateNotification = () => {
    navigate(
      `${RouteNames.Notifications}/${RouteNames.NotificationPush}?tab=notification`,
    );
  };

  const onOrderCard = () => {
    console.log("Commander une carte PVC");
  };

  const onSponsorship = () => {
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
            <div key={index}>
              <ChartKpi key={index} {...item} index={index} />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 px-3 pb-6 md:grid-cols-2 lg:grid-cols-4">
          <Button
            key="create-glowave"
            title="Créer une GloWave ou modèle"
            onClick={onCreateGlowave}
          />
          <Button
            key="create-notification"
            title="Créer une notification"
            onClick={onCreateNotification}
          />
          <Button
            key="order-card"
            title="Commander une carte PVC"
            onClick={onOrderCard}
          />
          <Button
            key="sponsorship"
            title="Parrainage"
            onClick={onSponsorship}
          />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
