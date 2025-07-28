import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { Progress } from "@/components/ui/progress";

import Dashboard from "@/assets/Dashboard.svg";
import Left from "@/assets/left.svg";
import Logo from "@/assets/Logo.svg";
import LogoGloware from "@/assets/LogoGlowave.svg";
import Members from "@/assets/Members.svg";
import Mes from "@/assets/Mes.svg";
import Notification from "@/assets/Notfication.svg";
import Parrainage from "@/assets/Parrainage.svg";
import Prospects from "@/assets/Prospects.svg";
import Question from "@/assets/Question.svg";
import Statistiques from "@/assets/Statistiques.svg";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";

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
    to: "#",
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
    to: "#",
    icon: Members,
    label: "Membres",
    alt: "Membres",
  },
  {
    to: "#",
    icon: Parrainage,
    label: "Parrainage",
    alt: "Parrainage",
  },
];

interface SideBarProps {
  isCollapsed: boolean;
}

const SideBar = ({ isCollapsed }: SideBarProps) => {
  const location = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
          className="bg-deepPurple mb-8 flex cursor-pointer items-center gap-2 rounded-[6px] px-2 py-[6px] transition-all duration-200 hover:bg-opacity-80 hover:shadow-lg"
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
        {NAVIGATION_LINKS.map((link) => (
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
            <div className="bg-sideBar rounded-[12px] border border-solid p-[10px] transition-transform duration-200 hover:scale-[1.02]">
              <div className="mb-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <img
                    src={Logo}
                    alt="logo"
                    className="size-[18px] transition-transform duration-200 hover:scale-110"
                  />
                  <span className="text-xs text-white">Votre pack</span>
                </div>
                <span className="text-xs text-lightPurple">7/10</span>
              </div>

              {/* Thêm Progress bar */}
              <Progress
                value={70}
                className="mb-3 h-[3px] w-full rounded-full bg-[#FFFFFF26]"
              />

              <button className="button-sidebar w-full rounded-[12px] border-[1px] border-solid border-boderSidebar px-[30px] py-[6px] text-xs text-lavenderGray transition-all duration-200 hover:scale-105 hover:bg-lavenderGray/10 hover:shadow-md">
                Modifier votre pack
              </button>
            </div>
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
