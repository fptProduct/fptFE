import { useState } from "react";
import { Outlet } from "react-router-dom";

import { cn } from "@/lib/utils";

import NavBar from "../modules/dashboard/_components/navbar";
import SideBar from "../modules/dashboard/_components/sidebar";

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen">
      <SideBar isCollapsed={isCollapsed} />
      <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed} />
      <main
        className={cn(
          "min-h-screen overflow-y-auto pt-[72px] transition-all duration-200",
          isCollapsed
            ? "ml-[var(--sidebar-collapsed-width)]"
            : "ml-[var(--sidebar-full-width)]",
        )}
      >
        <div className="">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
