import { useState } from "react";
import { Outlet } from "react-router-dom";

import { cn } from "@/lib/utils";

import NavBar from "../modules/dashboard/_components/navbar";
import SideBar from "../modules/dashboard/_components/sidebar";
import NavbarIphone from "../modules/dashboard/_components/sidebar-mobile";

const DashboardLayout = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-deepPurple">
      {/* Desktop Sidebar - hidden on mobile and tablet */}
      <div className="hidden lg:block">
        <SideBar isCollapsed={isCollapsed} />
      </div>

      {/* Mobile/Tablet Navigation - visible on mobile and tablet */}
      <NavbarIphone />

      {/* Main Content */}
      <div className="flex flex-col">
        <NavBar onToggle={setIsCollapsed} isCollapsed={isCollapsed} />
        <main
          className={cn(
            "min-h-screen overflow-y-auto pt-[72px] transition-all duration-200",
            // Desktop margin
            isCollapsed
              ? "lg:ml-[var(--sidebar-collapsed-width)]"
              : "lg:ml-[var(--sidebar-full-width)]",
            // Mobile/Tablet margin
            "ml-0 pb-20 lg:pb-0", // Add padding bottom on mobile/tablet for the navbar
          )}
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
