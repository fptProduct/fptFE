import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import Dashboard from "@/assets/Dashboard.svg";
import Left from "@/assets/left.svg";
import Logo from "@/assets/Logo.svg";
import Mes from "@/assets/logo-figma.svg";
import LogoGloware from "@/assets/LogoGlowave.svg";
import Members from "@/assets/Members.svg";
import Notification from "@/assets/Notfication.svg";
import Parrainage from "@/assets/Parrainage.svg";
import Prospects from "@/assets/Prospects.svg";
import Question from "@/assets/Question.svg";
import Statistiques from "@/assets/Statistiques.svg";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import { getValidatedUserRole } from "@/utils/get-role";

import PackProgress from "./pack-progress";
import UserDropdown from "./user-dropdown";

import "@/index.css";

const NAVIGATION_LINKS = [
  {
    to: RouteNames.DashBoard,
    icon: Dashboard,
    label: "Dashboard",
    alt: "Dashboard",
  },
  {
    to: RouteNames.MesGloWave,
    icon: Mes,
    label: "Mes GloWave",
    alt: "Mes GloWave",
  },
  {
    to: RouteNames.Notifications,
    icon: Notification,
    label: "Notifications",
    alt: "Notifications",
  },
  {
    to: RouteNames.Prospects,
    icon: Prospects,
    label: "Prospects",
    alt: "Prospects",
  },
  {
    to: "#",
    icon: Statistiques,
    label: "Statistiques",
    alt: "Statistiques",
  },
  {
    to: RouteNames.Membres,
    icon: Members,
    label: "Membres",
    alt: "Membres",
  },
  {
    to: RouteNames.Sponsorship,
    icon: Parrainage,
    label: "Parrainage",
    alt: "Parrainage",
  },
  // {
  //   to: RouteNames.MesClients,
  //   icon: Parrainage,
  //   label: "Mes Clients",
  //   alt: "Mes Clients",
  // },
];

const NAVIGATION_LINKS_2 = [
  {
    to: RouteNames.DashBoard,
    icon: Dashboard,
    label: "Dashboard",
    alt: "Dashboard",
  },
  {
    to: RouteNames.MesGloWave,
    icon: Mes,
    label: "Mes GloWave",
    alt: "Mes GloWave",
  },
  {
    to: RouteNames.Notifications,
    icon: Notification,
    label: "Notifications",
    alt: "Notifications",
  },
  {
    to: RouteNames.Prospects,
    icon: Prospects,
    label: "Prospects",
    alt: "Prospects",
  },
  {
    to: "#",
    icon: Statistiques,
    label: "Statistiques",
    alt: "Statistiques",
  },
  {
    to: RouteNames.Membres,
    icon: Members,
    label: "Membres",
    alt: "Membres",
  },
  {
    to: RouteNames.MesClients,
    icon: Parrainage,
    label: "Mes Clients",
    alt: "Mes Clients",
  },
];

interface SideBarProps {
  isCollapsed: boolean;
}
// Role-based navigation links
const getNavigationLinks = (role: "user" | "sell") => {
  return role === "sell" ? NAVIGATION_LINKS_2 : NAVIGATION_LINKS;
};

const SideBar = ({ isCollapsed }: SideBarProps) => {
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // Get navigation links based on current user role
  const role = getValidatedUserRole();
  const currentNavigationLinks = getNavigationLinks(role);

  return (
    <div
      className={cn(
        "fixed left-0 top-0 z-30 flex h-screen flex-col border-r border-GunmetalGray px-3 pt-3 transition-all duration-300",
        isCollapsed
          ? "w-[var-(--sidebar-collapsed-width)]"
          : "w-[var-(--sidebar-full-width)]",
      )}
    >
      {/* Header */}
      <div className="relative">
        <div
          className="mb-8 flex cursor-pointer items-center gap-2 rounded-[6px] bg-deepPurple px-2 py-[6px] transition-all duration-200 hover:bg-opacity-80 hover:shadow-lg"
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        >
          <img
            src={Logo}
            alt="logo"
            className="size-[18px] transition-transform duration-200 hover:scale-110"
          />
          {!isCollapsed && (
            <>
              <span className="text-sm text-white/80">exemple@domain...</span>
              <img
                src={Left}
                alt="left"
                className={cn(
                  "transition-transform duration-200",
                  isDropdownOpen ? "rotate-90" : "hover:translate-x-1",
                )}
              />
            </>
          )}
        </div>
        <UserDropdown
          isOpen={isDropdownOpen}
          onClose={() => setIsDropdownOpen(false)}
        />
      </div>

      {/* Main nav */}
      <nav className="flex flex-col gap-2">
        {currentNavigationLinks.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className={cn(
              "flex items-center gap-3 rounded-[6px] px-2 py-[6px] text-white transition-all duration-200",
              "hover:bg-lavenderGray/20 hover:shadow-md",
              // check route
              location.pathname.startsWith(link.to) && "bg-GunmetalGray",
            )}
          >
            <img
              src={link.icon}
              alt={link.alt}
              className="size-[18px] transition-transform duration-200 group-hover:scale-110"
            />
            {!isCollapsed && (
              <span className="whitespace-nowrap text-sm">{link.label}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* footer nav*/}
      {!isCollapsed && (
        <>
          <div className="mb-[60px] mt-auto">
            <PackProgress current={8} total={30} />
          </div>

          <div className="mb-[78px] flex items-end justify-between">
            <img
              src={LogoGloware}
              alt="logo Gloware"
              className="h-[25px] w-[100px] transition-transform duration-200 hover:scale-105"
            />
            <div className="flex items-center gap-3">
              <Link
                to={"#"}
                className="transition-transform duration-200 hover:scale-110"
              >
                <img src={Question} alt="question" />
              </Link>
              <Link
                to={"#"}
                className="transition-transform duration-200 hover:scale-110"
              >
                <img src={Notification} alt="notification" />
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SideBar;
