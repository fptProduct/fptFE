// import CommonButton from "@/components/common/button";
// import CardNotification from "@/components/common/card-notification";
// import ChartDashboard from "@/components/common/chart";
import { useDashboard } from "@/components/layouts/dashboard-layout";
import Button from "@/components/modules/dashboard/dashboard-page/components/button";
import Chart from "@/components/modules/dashboard/dashboard-page/components/chart";

import NavBar from "../_components/navbar";

const chartTitles = [
  "Nombre de vues",
  "Économies d’eau",
  "Économies financières",
  "Applications installées",
  "Abonnés",
  "Notifications envoyées",
];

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
      <div className="dashboard-gradient1 py-[72px]">
        <div className="grid grid-cols-1 gap-4 p-3 md:grid-cols-2 lg:grid-cols-3">
          {chartTitles.map((title) => (
            <Chart key={title} title={title} />
          ))}
          {/* <ChartDashboard /> */}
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
