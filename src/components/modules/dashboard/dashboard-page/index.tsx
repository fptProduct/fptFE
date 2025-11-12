import { useDashboard } from "@/components/layouts/dashboard-layout";

import { Trend } from "@/services/dashboard/types";
import { useUserStores } from "@/services/user/stores";

import NavBar from "../_components/navbar";

import DashboardAdmin from "./dashboard-admin";
import DashboardClient from "./dashboard-client";

export const getTrendColor = (trend: Trend) => {
  switch (trend) {
    case "UP":
      return "success";
    case "DOWN":
      return "danger";
    default:
      return "default";
  }
};

const DashboardPage = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();

  const user = useUserStores((state) => state.user!);

  const currentDasboard = () => {
    switch (true) {
      case user.adminRole === "ADMIN" && user.userType === "R":
        return <DashboardAdmin />;
      // case user.userType === "R":
      //   return;
      default:
        return <DashboardClient />;
    }
  };

  return (
    <div>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <p className="text-lg font-semibold">Dashboard</p>
      </NavBar>
      <div className="px-3 pb-16 pt-3 lg:pb-3">{currentDasboard()}</div>
    </div>
  );
};

export default DashboardPage;
