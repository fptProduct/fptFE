import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

import Burger from "@/assets/burger.svg";
import Dashboard from "@/assets/Dashboard.svg";
import Mes from "@/assets/logo-icon.svg";
import Members from "@/assets/Members.svg";
import Notification from "@/assets/Notfication.svg";
import Parrainage from "@/assets/Parrainage.svg";
import Prospects from "@/assets/Prospects.svg";
import Statistiques from "@/assets/Statistiques.svg";
import { cn } from "@/lib/utils";
import { RouteNames } from "@/services/app/route-names";
import type { UserRole } from "@/utils/get-role";
import { getValidatedUserRole, USER_ROLES } from "@/utils/get-role";

const BASE_MOBILE_ITEMS = [
  {
    id: "dashboard",
    icon: Dashboard,
    label: "Dashboard",
    to: RouteNames.DashBoard,
  },
  {
    id: "notifications",
    icon: Notification,
    label: "Notifications",
    to: RouteNames.Notifications,
  },
  {
    id: "mes-glowave",
    icon: Mes,
    label: "Mes GloWave",
    to: RouteNames.MesGloWave,
  },
  // just for user
  {
    id: "parrainage",
    icon: Parrainage,
    label: "Parrainage",
    to: RouteNames.Sponsorship,
    role: USER_ROLES.USER,
  },
  // just for sale
  {
    id: "mes-clients",
    icon: Parrainage,
    label: "Mes Clients",
    to: RouteNames.MesClients,
    role: USER_ROLES.SALE,
  },
  {
    id: "menu",
    icon: Burger,
    label: "Menu",
    to: "#",
  },
];

const MENU_ITEMS = [
  {
    id: "members",
    icon: Members,
    label: "Membres",
    to: RouteNames.Membres,
  },
  {
    id: "prospects",
    icon: Prospects,
    label: "Prospects",
    to: RouteNames.Prospects,
  },
  {
    id: "statistics",
    icon: Statistiques,
    label: "Statistiques",
    to: RouteNames.Statistiques,
  },
];

const SidebarIphone = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // Role
  const [role, setRole] = useState<UserRole>(USER_ROLES.USER);

  // Get role from localStorage
  useEffect(() => {
    const savedRole = getValidatedUserRole();
    setRole(savedRole);
  }, []);

  const handleMenuClick = (e: React.MouseEvent, itemId: string) => {
    if (itemId === "menu") {
      e.preventDefault();
      setIsMenuOpen(!isMenuOpen);
    }
  };

  // filter the navigation items based on role
  const filteredNavItems = BASE_MOBILE_ITEMS.filter(
    (item) => !item.role || item.role === role,
  );

  return (
    <>
      {/* Menu overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-deepPurple backdrop-blur-sm lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        >
          <div className="absolute bottom-12 left-0 right-0 rounded-t-2xl border-t border-GunmetalGray bg-GunmetalGray/70 p-4 backdrop-blur-md">
            <div className="grid grid-cols-2 gap-4">
              {MENU_ITEMS.map((item) => (
                <Link
                  key={item.id}
                  to={item.to}
                  className="flex items-center gap-3 rounded-lg p-3 text-lavenderGray transition-colors hover:bg-lavenderGray/20"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <img src={item.icon} alt={item.label} className="size-5" />
                  <span className="text-sm">{item.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-GunmetalGray bg-black px-4 py-2 pb-4 lg:hidden">
        <nav className="flex items-center justify-between">
          {filteredNavItems.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className={cn(
                "flex flex-1 flex-col items-center gap-1",
                location.pathname === item.to
                  ? "text-white"
                  : "text-lavenderGray",
              )}
              onClick={(e) => handleMenuClick(e, item.id)}
            >
              <img src={item.icon} alt={item.label} className="size-5" />
              <span className="text-[10px]">{item.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </>
  );
};

export default SidebarIphone;
