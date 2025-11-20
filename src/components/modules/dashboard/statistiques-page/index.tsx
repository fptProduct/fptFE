import { useDashboard } from "@/components/layouts/dashboard-layout";

import type { Statistics } from "@/services/dashboard/types";
import { useUserStores } from "@/services/user/stores";

import NavBar from "../_components/navbar";

import StatisticsAdmin from "./statistics-admin";
import StatisticsClient from "./statistics-client";
import StatisticsSale from "./statistics-sale";

const Statistics = () => {
  const { isCollapsed, setIsCollapsed } = useDashboard();
  const user = useUserStores((state) => state.user!);

  const currentStatistics = () => {
    switch (true) {
      case user.adminRole === "ADMIN" && user.userType === "R":
        return <StatisticsAdmin />;
      case user.userType === "R":
        return <StatisticsSale />;
      default:
        return <StatisticsClient />;
    }
  };

  return (
    <>
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed}>
        <p className="text-lg font-semibold">Statistique</p>
      </NavBar>

      <div className="px-3 pb-16 lg:pb-0">{currentStatistics()}</div>
    </>
  );
};

export default Statistics;
