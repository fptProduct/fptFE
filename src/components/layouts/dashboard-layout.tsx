import { createContext, useContext, useState } from "react";
import { Outlet } from "react-router-dom";

import { cn } from "@/lib/utils";

import SideBar from "../modules/dashboard/_components/sidebar";

interface DashboardContextType {
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

const DashboardContext = createContext<DashboardContextType | undefined>(
  undefined,
);

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error("useDashboard must be used within DashboardLayout");
  }
  return context;
};

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <DashboardContext.Provider value={{ isCollapsed, setIsCollapsed }}>
      <div className="min-h-screen">
        <div className="hidden lg:block">
          <SideBar isCollapsed={isCollapsed} />
        </div>
        <main
          className={cn(
            "dashboard-gradient min-h-screen overflow-y-auto transition-all duration-200",
            isCollapsed
              ? "lg:ml-[var(--sidebar-collapsed-width)]"
              : "lg:ml-[var(--sidebar-full-width)]",
          )}
        >
          <div className="">
            <Outlet />
          </div>
        </main>
      </div>
    </DashboardContext.Provider>
  );
};

export default DashboardLayout;
