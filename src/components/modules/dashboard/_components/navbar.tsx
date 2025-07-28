import { useLocation } from "react-router-dom";

import Burger from "@/assets/burger.svg";
import { cn } from "@/lib/utils";
import { PAGE_TITLES } from "@/services/app/constants";

interface NavBarProps {
  onToggle: (isCollapsed: boolean) => void;
  isCollapsed: boolean;
  title?: string;
}

const NavBar = ({ onToggle, isCollapsed, title }: NavBarProps) => {
  const location = useLocation();
  const pageTitle = title || PAGE_TITLES[location.pathname] || "Dashboard";

  return (
    <div
      className={cn(
        "fixed top-0 z-20 flex h-[72px] items-center gap-3 border-b border-GunmetalGray bg-deepPurple/95 px-3 backdrop-blur-md transition-all duration-200",
        // Desktop width
        isCollapsed
          ? "lg:right-0 lg:w-[calc(100%-var(--sidebar-collapsed-width))]"
          : "lg:right-0 lg:w-[calc(100%-var(--sidebar-full-width))]",
        // Mobile/Tablet width
        "right-0 w-full",
      )}
    >
      {/* Burger icon - only visible on desktop */}
      <img
        src={Burger}
        alt="Burger"
        className={cn(
          "hidden cursor-pointer transition-transform duration-200 lg:block",
          isCollapsed && "rotate-180",
        )}
        onClick={() => onToggle(!isCollapsed)}
      />

      {/* Title */}
      <p className="text-xl font-semibold text-white">{pageTitle}</p>
    </div>
  );
};

export default NavBar;
